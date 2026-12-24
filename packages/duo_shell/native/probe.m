// What the shell says of itself on stderr: the window's size, and every view of UIKit's that is a bar, or stands in one,
// with where it is; the app's own buttons; and one of them pressed by its name, to push a page.
#import <Metal/Metal.h>
#import <QuartzCore/QuartzCore.h>
#import <UIKit/UIKit.h>
#import <objc/runtime.h>
#import <stdatomic.h>

@interface NSObject (Host)
- (void)placeDots;
- (void)requestFrame;
@end

extern double mb_now_ms(void);

static UIWindow *probe_window(void) {
  for (UIScene *sc in UIApplication.sharedApplication.connectedScenes)
    if ([sc isKindOfClass:UIWindowScene.class])
      for (UIWindow *w in ((UIWindowScene *)sc).windows)
        if (w.isKeyWindow) return w;
  return nil;
}

static void probe_walk(UIView *v, UIWindow *w, BOOL bar, int depth) {
  if (v.hidden || v.alpha < 0.01) return;
  NSString *name = NSStringFromClass(v.class);
  BOOL here = bar || [name containsString:@"Bar"] || [name containsString:@"MBView"];
  if (here) {
    CGRect r = [v convertRect:v.bounds toView:w];
    NSString *said = v.accessibilityLabel ?: ([v isKindOfClass:UILabel.class] ? ((UILabel *)v).text : @"");
    fprintf(stderr, "PROBE %*s%s [%.1f %.1f %.1f %.1f] %s\n", depth, "", name.UTF8String, r.origin.x, r.origin.y,
            r.size.width, r.size.height, said.UTF8String ?: "");
  }
  for (UIView *s in v.subviews) probe_walk(s, w, [name containsString:@"Bar"] || bar, depth + 1);
}

static UIView *probe_find(UIView *v) {
  if ([NSStringFromClass(v.class) isEqualToString:@"MBView"]) return v;
  for (UIView *s in v.subviews) {
    UIView *f = probe_find(s);
    if (f) return f;
  }
  return nil;
}

// The app's own control called `name` (the first), as a screen reader finds it; `press` pressed as it presses it. Each
// button and tab of the app's own is said with where it is.
static BOOL probe_press(NSArray *els, NSString *name) {
  for (id e in els) {
    if ([[e accessibilityLabel] hasPrefix:name] && [e accessibilityActivate]) return YES;
    if (probe_press([e accessibilityElements], name)) return YES;
  }
  return NO;
}

static void probe_own(NSArray *els) {
  for (id e in els) {
    if ([e accessibilityTraits] & UIAccessibilityTraitButton) {
      CGRect r = [e accessibilityFrame];
      fprintf(stderr, "PROBE own button [%.1f %.1f %.1f %.1f] %s\n", r.origin.x, r.origin.y, r.size.width, r.size.height,
              [e accessibilityLabel].UTF8String ?: "");
    }
    probe_own([e accessibilityElements]);
  }
}

// The system's tabs, as the host holds them: which carry a dot, and where each dot drawn stands.
static void probe_dots(UIViewController *c) {
  if ([NSStringFromClass(c.class) isEqualToString:@"MBTabs"]) {
    fprintf(stderr, "DOTS %.1f ids=%s shown=%d hidden=%d", mb_now_ms(), [[[c valueForKey:@"dotTabIds"] allObjects] componentsJoinedByString:@","].UTF8String ?: "-",
            [[c valueForKey:@"shown"] boolValue], ((UITabBarController *)c).tabBarHidden);
    for (UIView *d in [[c valueForKey:@"moreDots"] allValues])
      fprintf(stderr, " dot[%.1f %.1f %.1f] hidden=%d alpha=%.2f in=%d above=%d", d.frame.origin.x, d.frame.origin.y, d.frame.size.width, d.hidden, d.alpha,
              d.window != nil, (int)(d.superview.subviews.count - 1 - [d.superview.subviews indexOfObject:d]));
    for (UITab *t in ((UITabBarController *)c).tabs) {
      CGRect r = [t frameInView:c.view];
      fprintf(stderr, " tab %s [%.1f %.1f %.1f %.1f]", t.identifier.UTF8String, r.origin.x, r.origin.y, r.size.width, r.size.height);
    }
    fprintf(stderr, "\n");
  }
  for (UIViewController *k in c.childViewControllers) probe_dots(k);
}

// The host asked to place its dots once more, and nothing else.
static void probe_place_dots(UIViewController *c) {
  if ([NSStringFromClass(c.class) isEqualToString:@"MBTabs"]) [c performSelector:@selector(placeDots)];
  for (UIViewController *k in c.childViewControllers) probe_place_dots(k);
  probe_dots(c);
}

// Each time the host places its dots, what it knew then; each drawable asked for, how long it took to come.
static IMP placed_was, drawable_was;
static void placed_now(id me, SEL c) {
  ((void (*)(id, SEL))placed_was)(me, c);
  fprintf(stderr, "PLACED %.1f ids=%d shown=%d hidden=%d dots=%d\n", mb_now_ms(), (int)[[me valueForKey:@"dotTabIds"] count],
          [[me valueForKey:@"shown"] boolValue], ((UITabBarController *)me).tabBarHidden, (int)[[me valueForKey:@"moreDots"] count]);
}
static id drawable_now(id me, SEL c) {
  double t = mb_now_ms();
  id d = ((id(*)(id, SEL))drawable_was)(me, c);
  fprintf(stderr, "DRAWABLE %.1f got=%d waited %.1f\n", mb_now_ms(), d != nil, mb_now_ms() - t);
  return d;
}

// What is in each drawable as it is handed over: two rows of it copied out by the same command buffer, said once that is
// done (24 greys a row, evenly spaced), with how it ended and how long the GPU took. The layer is made readable for it.
static IMP present_was, commit_was, only_was;
static atomic_int handed;
static void only_now(id me, SEL c, BOOL only) { ((void (*)(id, SEL, BOOL))only_was)(me, c, NO); }
static void present_now(id<MTLCommandBuffer> me, SEL c, id<CAMetalDrawable> d) {
  id<MTLTexture> t = d.texture;
  int n = atomic_fetch_add(&handed, 1) + 1;
  size_t row = t.width * 4;
  id<MTLBuffer> b = [t.device newBufferWithLength:row * 2 options:MTLResourceStorageModeShared];
  id<MTLBlitCommandEncoder> e = [me blitCommandEncoder];
  for (int i = 0; i < 2; i++)
    [e copyFromTexture:t sourceSlice:0 sourceLevel:0 sourceOrigin:MTLOriginMake(0, t.height * (i ? 50 : 14) / 100, 0)
              sourceSize:MTLSizeMake(t.width, 1, 1) toBuffer:b destinationOffset:row * i destinationBytesPerRow:row destinationBytesPerImage:row];
  [e endEncoding];
  double at = mb_now_ms();
  [me addCompletedHandler:^(id<MTLCommandBuffer> k) {
    char out[128] = {0};
    const uint8_t *p = b.contents;
    for (int i = 0; i < 48; i++) {
      size_t x = (size_t)(((i % 24) + 0.5) * t.width / 24);
      snprintf(out + i * 2, 3, "%02x", p[(i / 24) * row + x * 4]);
    }
    fprintf(stderr, "HANDED %.1f #%d status=%ld gpu=%.1f since=%.1f %s\n", mb_now_ms(), n, (long)k.status,
            (k.GPUEndTime - k.GPUStartTime) * 1000, mb_now_ms() - at, out);
  }];
  ((void (*)(id, SEL, id))present_was)(me, c, d);
}
static void commit_now(id<MTLCommandBuffer> me, SEL c) {
  double at = mb_now_ms();
  [me addCompletedHandler:^(id<MTLCommandBuffer> k) {
    double all = mb_now_ms() - at;
    if (k.status != MTLCommandBufferStatusCompleted || all > 100)
      fprintf(stderr, "CB %.1f status=%ld took=%.1f gpu=%.1f %s\n", mb_now_ms(), (long)k.status, all, (k.GPUEndTime - k.GPUStartTime) * 1000,
              k.error.localizedDescription.UTF8String ?: "");
  }];
  ((void (*)(id, SEL))commit_was)(me, c);
}
// The times alone, nothing of the frame's touched: when each was presented, committed and done with, by its number.
static _Thread_local int light_n;
static void light_present(id<MTLCommandBuffer> me, SEL c, id<CAMetalDrawable> d) {
  light_n = atomic_fetch_add(&handed, 1) + 1;
  fprintf(stderr, "PRESENT %.1f #%d\n", mb_now_ms(), light_n);
  ((void (*)(id, SEL, id))present_was)(me, c, d);
}
static void light_commit(id<MTLCommandBuffer> me, SEL c) {
  int n = light_n;
  light_n = 0;
  if (n) [me addCompletedHandler:^(id<MTLCommandBuffer> k) { fprintf(stderr, "DONE %.1f #%d status=%ld\n", mb_now_ms(), n, (long)k.status); }];
  ((void (*)(id, SEL))commit_was)(me, c);
  if (n) fprintf(stderr, "COMMIT %.1f #%d\n", mb_now_ms(), n);
}
static void probe_metal(void) {
  const char *way = getenv("DUO_METAL") ?: "times";
  if (!strcmp(way, "none")) return;
  id<MTLCommandBuffer> b = [[MTLCreateSystemDefaultDevice() newCommandQueue] commandBuffer];
  if (strcmp(way, "read")) {
    present_was = method_setImplementation(class_getInstanceMethod(object_getClass(b), @selector(presentDrawable:)), (IMP)light_present);
    commit_was = method_setImplementation(class_getInstanceMethod(object_getClass(b), @selector(commit)), (IMP)light_commit);
    return;
  }
  only_was = method_setImplementation(class_getInstanceMethod(CAMetalLayer.class, @selector(setFramebufferOnly:)), (IMP)only_now);
  present_was = method_setImplementation(class_getInstanceMethod(object_getClass(b), @selector(presentDrawable:)), (IMP)present_now);
  commit_was = method_setImplementation(class_getInstanceMethod(object_getClass(b), @selector(commit)), (IMP)commit_now);
}

static void probe_say(void) {
  UIWindow *w = probe_window();
  if (!w) return;
  probe_dots(w.rootViewController);
  UIEdgeInsets i = w.rootViewController.view.safeAreaInsets;
  fprintf(stderr, "PROBE window %.1f x %.1f scale %.1f safe top %.1f left %.1f bottom %.1f right %.1f\n",
          w.bounds.size.width, w.bounds.size.height, w.screen.scale, i.top, i.left, i.bottom, i.right);
  probe_walk(w, w, NO, 0);
  probe_own(probe_find(w).accessibilityElements);
  fprintf(stderr, "PROBE end\n");
}

// The host's callbacks, as its header has them (the first two alone used).
typedef struct {
  void (*frame)(int32_t, double, double, double, double);
  void (*pointer)(int32_t, int32_t, double, double, int32_t);
} probe_callbacks;
extern probe_callbacks mb_cb;
extern int mb_render_present_busy_of(int wid);
extern int mb_render_drive_on(void);
extern void mb_render_skip_hidden(void);

static double probe_t0;
static double probe_ms(void) { return mb_now_ms() - probe_t0; }

// What the app says of a page on its way, by a number each: with the host's clock as it is said.
void nav_dbg(double code, double a, double b, double c) {
  fprintf(stderr, "NAV %.1f #%d %.3f %.3f %.3f\n", probe_ms(), (int)code, a - (code == 1 || code == 2 || code == 5 ? probe_t0 : 0), b, c);
}

// The host's own state, a line each `every` ms for `for_ms`: its display link, whether a frame is wanted, whether one waits
// for a drawable.
static int asked;
static IMP asked_was;
static void asked_now(id me, SEL c) {
  asked++;
  ((void (*)(id, SEL))asked_was)(me, c);
}

static void probe_host(NSString *why) {
  UIView *v = probe_find(probe_window());
  CADisplayLink *l = [v valueForKey:@"link"];
  fprintf(stderr, "HOST %.1f %s paused=%d asked=%d want=%d busy=%d drive=%d tx=%d link=%.1f app=%ld scene=%ld\n", probe_ms(), why.UTF8String,
          l.paused, asked, [[v valueForKey:@"wantFrame"] boolValue], mb_render_present_busy_of(0), mb_render_drive_on(),
          ((CAMetalLayer *)v.layer).presentsWithTransaction, l.timestamp * 1000.0 - probe_t0,
          (long)UIApplication.sharedApplication.applicationState, (long)v.window.windowScene.activationState);
}

static void probe_watch(int left) {
  if (left <= 0) return;
  probe_host(@"watch");
  dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (left > 60 ? 25 : 250) * NSEC_PER_MSEC), dispatch_get_main_queue(), ^{ probe_watch(left - 1); });
}

// Where the app's own control called `name` stands, by what it says to a screen reader.
static BOOL probe_place(NSArray *els, NSString *name, CGRect *r) {
  for (id e in els) {
    if ([[e accessibilityLabel] hasPrefix:name] && !CGRectIsEmpty([e accessibilityFrame])) {
      *r = [e accessibilityFrame];
      return YES;
    }
    if (probe_place([e accessibilityElements], name, r)) return YES;
  }
  return NO;
}

// A finger put down and lifted at x, y, through the host's own callback.
static void probe_finger(double x, double y) {
  UIView *v = probe_find(probe_window());
  mb_cb.pointer(0, 10, x, y, 1);
  [v performSelector:@selector(requestFrame)];
  dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 70 * NSEC_PER_MSEC), dispatch_get_main_queue(), ^{
    mb_cb.pointer(0, 12, x, y, 1);
    [v performSelector:@selector(requestFrame)];
  });
}

// Every two seconds what stands on screen is said (unless DUO_QUIET); a file `tap` in the app's Documents holds, once, the
// name of a control to press as a screen reader does, or `@x,y` to touch there, or `?` for the host's state alone.
void probe_begin(void) {
  probe_t0 = mb_now_ms();
  // (how often a frame was asked of the host, by whatever: counted, nothing else changed)
  asked_was = method_setImplementation(class_getInstanceMethod(NSClassFromString(@"MBView"), @selector(requestFrame)), (IMP)asked_now);
  Method dots = class_getInstanceMethod(NSClassFromString(@"MBTabs"), @selector(placeDots));  // (an earlier host has none)
  if (dots) placed_was = method_setImplementation(dots, (IMP)placed_now);
  drawable_was = method_setImplementation(class_getInstanceMethod(CAMetalLayer.class, @selector(nextDrawable)), (IMP)drawable_now);
  probe_metal();
  BOOL quiet = getenv("DUO_QUIET") != NULL;
  static dispatch_source_t t;
  static int n;
  t = dispatch_source_create(DISPATCH_SOURCE_TYPE_TIMER, 0, 0, dispatch_get_main_queue());
  dispatch_source_set_timer(t, dispatch_time(DISPATCH_TIME_NOW, NSEC_PER_SEC), 200 * NSEC_PER_MSEC, 0);
  dispatch_source_set_event_handler(t, ^{
    NSString *f = [NSSearchPathForDirectoriesInDomains(NSDocumentDirectory, NSUserDomainMask, YES).firstObject
        stringByAppendingPathComponent:@"tap"];
    NSString *s = [NSString stringWithContentsOfFile:f encoding:NSUTF8StringEncoding error:nil];
    if (s) {
      [NSFileManager.defaultManager removeItemAtPath:f error:nil];
      s = [s stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet];
      double x = 0, y = 0;
      int done = 1;
      probe_host(@"before");
      if (sscanf(s.UTF8String, "@%lf,%lf", &x, &y) == 2) probe_finger(x, y);
      else if ([s hasPrefix:@"!"]) {
        CGRect r;
        done = probe_place(probe_find(probe_window()).accessibilityElements, [s substringFromIndex:1], &r);
        if (done) {
          fprintf(stderr, "PROBE touch %.1f %.1f\n", r.origin.x + 80, CGRectGetMidY(r));
          probe_finger(r.origin.x + 80, CGRectGetMidY(r));
        }
      } else if ([s isEqualToString:@"?ca"]) {
        // (a change of the system's own on screen, no frame of the app's: a small black mark at the top)
        UIView *m = [[UIView alloc] initWithFrame:CGRectMake(200, 0, 24, 6)];
        m.backgroundColor = UIColor.blackColor;
        [probe_window() addSubview:m];
      } else if ([s isEqualToString:@"?again"]) {
        // (the same frame once more, whole: the host told that what it last handed over does not stand on screen)
        mb_render_skip_hidden();
        [probe_find(probe_window()) performSelector:@selector(requestFrame)];
      } else if ([s isEqualToString:@"?dots"]) probe_place_dots(probe_window().rootViewController);
      else if (![s isEqualToString:@"?"]) done = probe_press(probe_find(probe_window()).accessibilityElements, s);
      fprintf(stderr, "PROBE %.1f pressed %s: %d\n", probe_ms(), s.UTF8String, done);
      probe_watch(120);
    }
    if (!quiet && ++n % 10 == 0) probe_say();
  });
  dispatch_resume(t);
}
