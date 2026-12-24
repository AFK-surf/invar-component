// A Metal layer and nothing else (a control): whether the last of a few frames, the first of them slow, stands on screen.
#import <Metal/Metal.h>
#import <QuartzCore/QuartzCore.h>
#import <UIKit/UIKit.h>

@interface BareView : UIView
@end
@implementation BareView {
  id<MTLCommandQueue> _queue;
  dispatch_queue_t _presenting;
  CADisplayLink *_link;
  int _n, _turn;
  id<MTLRenderPipelineState> _busy;
  int _turns;
  dispatch_semaphore_t _three;
  BOOL _waiting;
}
+ (Class)layerClass { return CAMetalLayer.class; }
- (void)begin {
  CAMetalLayer *l = (CAMetalLayer *)self.layer;
  l.device = MTLCreateSystemDefaultDevice();
  l.pixelFormat = MTLPixelFormatBGRA8Unorm;
  l.framebufferOnly = !getenv("OPEN");
  l.contentsScale = self.traitCollection.displayScale;
  _queue = [l.device newCommandQueue];
  {
    NSError *bad = nil;
    id<MTLLibrary> lib = [l.device newLibraryWithSource:@"#include <metal_stdlib>\nusing namespace metal;\n"
        "vertex float4 v(uint i [[vertex_id]]) { return float4(i == 1 ? 3 : -1, i == 2 ? 3 : -1, 0, 1); }\n"
        "fragment float4 f(float4 p [[position]], constant int &n [[buffer(0)]], constant float &g [[buffer(1)]]) {\n"
        "  float a = p.x * 1e-3;\n  for (int i = 0; i < n; i++) a = sin(a * 1.7 + p.y * 1e-3);\n  return float4(g, g, g + a * 1e-4, 1); }" options:nil error:&bad];
    MTLRenderPipelineDescriptor *d = [MTLRenderPipelineDescriptor new];
    d.vertexFunction = [lib newFunctionWithName:@"v"];
    d.fragmentFunction = [lib newFunctionWithName:@"f"];
    d.colorAttachments[0].pixelFormat = l.pixelFormat;
    _busy = [l.device newRenderPipelineStateWithDescriptor:d error:&bad];
    if (!_busy) fprintf(stderr, "BARE no pipeline %s\n", bad.description.UTF8String);
    _turns = [self turnsFor:atof(getenv("LOAD") ?: "350")];
  }
  _three = dispatch_semaphore_create(atoi(getenv("INFLIGHT") ?: "3"));
  _presenting = dispatch_queue_create("bare.present", DISPATCH_QUEUE_SERIAL);
  _link = [CADisplayLink displayLinkWithTarget:self selector:@selector(tick)];
  [_link addToRunLoop:NSRunLoop.mainRunLoop forMode:NSRunLoopCommonModes];
}
// How many turns take `ms`: a picture as big as the screen drawn aside and waited for, again with what that said.
- (int)turnsFor:(double)ms {
  CAMetalLayer *l = (CAMetalLayer *)self.layer;
  MTLTextureDescriptor *t = [MTLTextureDescriptor texture2DDescriptorWithPixelFormat:l.pixelFormat
      width:(NSUInteger)(self.bounds.size.width * l.contentsScale) height:(NSUInteger)(self.bounds.size.height * l.contentsScale) mipmapped:NO];
  t.usage = MTLTextureUsageRenderTarget;
  t.storageMode = MTLStorageModePrivate;
  id<MTLTexture> aside = [l.device newTextureWithDescriptor:t];
  double turns = 20;
  for (int i = 0; i < 6; i++) {
    id<MTLCommandBuffer> cb = [_queue commandBuffer];
    MTLRenderPassDescriptor *p = [MTLRenderPassDescriptor renderPassDescriptor];
    p.colorAttachments[0].texture = aside;
    p.colorAttachments[0].loadAction = MTLLoadActionClear;
    p.colorAttachments[0].storeAction = MTLStoreActionStore;
    id<MTLRenderCommandEncoder> e = [cb renderCommandEncoderWithDescriptor:p];
    int n = (int)turns;
    float grey = 1;
    [e setRenderPipelineState:_busy];
    [e setFragmentBytes:&n length:4 atIndex:0];
    [e setFragmentBytes:&grey length:4 atIndex:1];
    [e drawPrimitives:MTLPrimitiveTypeTriangle vertexStart:0 vertexCount:3];
    [e endEncoding];
    double t0 = CACurrentMediaTime();
    [cb commit];
    [cb waitUntilCompleted];
    double took = (CACurrentMediaTime() - t0) * 1000;
    fprintf(stderr, "BARE load turns %d took %.1f\n", n, took);
    if (fabs(took - ms) < ms * 0.2) break;
    turns = fmin(100000, fmax(1, turns * fmin(8, ms / fmax(took, 0.5))));
  }
  return (int)turns;
}
- (void)again { _link.paused = NO; }
// A turn: HEAVY slow frames then LIGHT quick ones, one a display's frame, all grey but the last, which is green on an even
// turn and blue on an odd one; then none until told to go on (a file `next`). INFLIGHT: how many on their way at most.
- (void)tick {
  @synchronized(self) {
    if (_waiting) return;
    _waiting = YES;
  }
  int n = _n++, heavy = atoi(getenv("HEAVY") ?: "2"), all = heavy + atoi(getenv("LIGHT") ?: "2"), turn = _turn;
  if (n >= all - 1) _link.paused = YES;
  CAMetalLayer *l = (CAMetalLayer *)self.layer;
  CGFloat k = l.contentsScale;
  CGSize sz = CGSizeMake(self.bounds.size.width * k, self.bounds.size.height * k);
  if (!CGSizeEqualToSize(l.drawableSize, sz)) l.drawableSize = sz;
  dispatch_async(_presenting, ^{
    @autoreleasepool {
      dispatch_semaphore_wait(self->_three, DISPATCH_TIME_FOREVER);
      double t0 = CACurrentMediaTime();
      id<CAMetalDrawable> d = [l nextDrawable];
      double t1 = CACurrentMediaTime();
      id<MTLCommandBuffer> cb = [self->_queue commandBuffer];
      BOOL last = n == all - 1;
      if (d) {
        MTLRenderPassDescriptor *p = [MTLRenderPassDescriptor renderPassDescriptor];
        p.colorAttachments[0].texture = d.texture;
        p.colorAttachments[0].loadAction = MTLLoadActionClear;
        p.colorAttachments[0].storeAction = MTLStoreActionStore;
        float g = 0.9 - 0.1 * n;
        p.colorAttachments[0].clearColor = !last ? MTLClearColorMake(g, g, g, 1) : turn % 2 ? MTLClearColorMake(0, 0, 0.8, 1) : MTLClearColorMake(0, 0.8, 0, 1);
        id<MTLRenderCommandEncoder> e = [cb renderCommandEncoderWithDescriptor:p];
        if (n < heavy) {
          int turns = self->_turns;
          [e setRenderPipelineState:self->_busy];
          [e setFragmentBytes:&turns length:4 atIndex:0];
          [e setFragmentBytes:&g length:4 atIndex:1];
          [e drawPrimitives:MTLPrimitiveTypeTriangle vertexStart:0 vertexCount:3];
        }
        [e endEncoding];
        [cb presentDrawable:d];
      }
      [cb addCompletedHandler:^(id<MTLCommandBuffer> c) {
        fprintf(stderr, "TURN %d done %d at %.1f status %ld\n", turn, n, CACurrentMediaTime() * 1000, (long)c.status);
        dispatch_semaphore_signal(self->_three);
        if (last) {
          fprintf(stderr, "TURN %d over\n", turn);
          dispatch_async(dispatch_get_main_queue(), ^{ [self wait]; });
        }
      }];
      [cb commit];
      fprintf(stderr, "TURN %d frame %d at %.1f drawable=%d waited %.1f\n", turn, n, t1 * 1000, d != nil, (t1 - t0) * 1000);
      @synchronized(self) { self->_waiting = NO; }
    }
  });
}
- (void)wait {
  NSString *f = [NSSearchPathForDirectoriesInDomains(NSDocumentDirectory, NSUserDomainMask, YES).firstObject stringByAppendingPathComponent:@"next"];
  if ([NSFileManager.defaultManager removeItemAtPath:f error:nil]) {
    _turn++;
    _n = 0;
    _link.paused = NO;
    return;
  }
  dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 100 * NSEC_PER_MSEC), dispatch_get_main_queue(), ^{ [self wait]; });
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
