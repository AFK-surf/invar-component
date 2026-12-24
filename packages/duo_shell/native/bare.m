// A Metal layer and nothing else of ours (a control): two seconds after it is up, 34 frames a display's frame apart, each
// one grey, a step darker, the last one green; then none. A screen left grey is a last frame the system never showed.
// BARE=plain: the layer alone; BARE=tabs: under a tab bar of the system's, its chosen tab changed as the frames begin.
#import <Metal/Metal.h>
#import <QuartzCore/QuartzCore.h>
#import <UIKit/UIKit.h>

@interface BareView : UIView
@end
@implementation BareView {
  id<MTLCommandQueue> _queue;
  dispatch_queue_t _presenting;
  CADisplayLink *_link;
  int _n;
  BOOL _waiting;
}
+ (Class)layerClass { return CAMetalLayer.class; }
- (void)begin {
  CAMetalLayer *l = (CAMetalLayer *)self.layer;
  l.device = MTLCreateSystemDefaultDevice();
  l.pixelFormat = MTLPixelFormatBGRA8Unorm;
  l.framebufferOnly = YES;
  l.contentsScale = self.traitCollection.displayScale;
  _queue = [l.device newCommandQueue];
  _presenting = dispatch_queue_create("bare.present", DISPATCH_QUEUE_SERIAL);
  _link = [CADisplayLink displayLinkWithTarget:self selector:@selector(tick)];
  [_link addToRunLoop:NSRunLoop.mainRunLoop forMode:NSRunLoopCommonModes];
}
- (void)again { _link.paused = NO; }
- (void)tick {
  @synchronized(self) {
    if (_waiting) return;
    _waiting = YES;
  }
  int n = ++_n;
  if (n >= 34) _link.paused = YES;
  CAMetalLayer *l = (CAMetalLayer *)self.layer;
  CGFloat k = l.contentsScale;
  l.drawableSize = CGSizeMake(self.bounds.size.width * k, self.bounds.size.height * k);
  dispatch_async(_presenting, ^{
    @autoreleasepool {
      double t0 = CACurrentMediaTime();
      id<CAMetalDrawable> d = [l nextDrawable];
      double t1 = CACurrentMediaTime();
      id<MTLCommandBuffer> cb = [self->_queue commandBuffer];
      if (d) {
        MTLRenderPassDescriptor *p = [MTLRenderPassDescriptor renderPassDescriptor];
        p.colorAttachments[0].texture = d.texture;
        p.colorAttachments[0].loadAction = MTLLoadActionClear;
        p.colorAttachments[0].storeAction = MTLStoreActionStore;
        double g = 0.95 - 0.02 * n;
        p.colorAttachments[0].clearColor = n >= 34 ? MTLClearColorMake(0, 0.8, 0, 1) : MTLClearColorMake(g, g, g, 1);
        [[cb renderCommandEncoderWithDescriptor:p] endEncoding];
        [cb presentDrawable:d];
      }
      [cb addCompletedHandler:^(id<MTLCommandBuffer> c) { fprintf(stderr, "BARE %.1f done %d status %ld\n", CACurrentMediaTime() * 1000, n, (long)c.status); }];
      [cb commit];
      fprintf(stderr, "BARE %.1f frame %d drawable=%d waited %.1f\n", t1 * 1000, n, d != nil, (t1 - t0) * 1000);
      @synchronized(self) { self->_waiting = NO; }
    }
  });
}
@end

@interface BareApp : UIResponder <UIApplicationDelegate>
@end
@implementation BareApp
@end

@interface BareScene : UIResponder <UIWindowSceneDelegate>
@property(nonatomic, strong) UIWindow *window;
@end
@implementation BareScene
- (void)scene:(UIScene *)scene willConnectToSession:(UISceneSession *)s options:(UISceneConnectionOptions *)o {
  self.window = [[UIWindow alloc] initWithWindowScene:(UIWindowScene *)scene];
  BOOL tabs = !strcmp(getenv("BARE") ?: "", "tabs");
  UITabBarController *bar = tabs ? [UITabBarController new] : nil;
  UIViewController *root = bar ?: [UIViewController new];
  if (bar) {
    NSMutableArray *all = [NSMutableArray array];
    for (NSString *n in @[ @"house", @"tray", @"person", @"gear" ])
      [all addObject:[[UITab alloc] initWithTitle:n image:[UIImage systemImageNamed:n] identifier:n
                                viewControllerProvider:^(UITab *t) { return [UIViewController new]; }]];
    bar.tabs = all;
  }
  self.window.rootViewController = root;
  [self.window makeKeyAndVisible];
  BareView *v = [[BareView alloc] initWithFrame:root.view.bounds];
  v.autoresizingMask = UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight;
  [root.view insertSubview:v atIndex:0];
  dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 2 * NSEC_PER_SEC), dispatch_get_main_queue(), ^{
    if (bar) bar.selectedTab = bar.tabs[1];
    [v begin];
  });
}
@end

int main(int argc, char **argv) {
  @autoreleasepool { return UIApplicationMain(argc, argv, nil, @"BareApp"); }
}
