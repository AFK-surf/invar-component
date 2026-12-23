"""Tests for deploy.py WebGPU companion packaging, retention, and boot_js edge cases."""
import gzip
import hashlib
import importlib.util
import json
import os
import re
import shutil
import subprocess
import tempfile
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('deploy', HERE / 'deploy.py')
deploy = importlib.util.module_from_spec(spec)
spec.loader.exec_module(deploy)


def make_fake_release(d: Path, tag: str) -> dict[str, bytes]:
    d.mkdir(parents=True, exist_ok=True)
    files = {
        'index.html': b'<!doctype html>',
        'invar_playground.wasm': b'\0asm\x01\x00\x00\x00' + tag.encode() * 10,
        'host.js': f'globalThis.__hostTag = "{tag}"; globalThis.__mbhost = {{ sawPending: !!globalThis.__invarPendingWebGPU, tag: "{tag}" }};'.encode(),
        'host_webgpu.js': f'globalThis.__invarPendingWebGPU = {{ abi: 3, tag: "{tag}", factory: () => ({{}}) }};'.encode(),
        'pion_host_bridge.mjs': f'export function attachHostBridge() {{ return {{ enter() {{}}, frameTimes: [] }}; }} // {tag}'.encode(),
        'pion_wasm_rt_web.min.mjs': f'export function createPionRuntime() {{ return {{ imports: {{}}, bindExports() {{}}, getMemory() {{ return null; }} }}; }} // {tag}'.encode(),
        'inter.woff2': b'wOF2' + tag.encode(),
    }
    for name, data in files.items():
        (d / name).write_bytes(data)
    return files


def test_python_packaging_and_retention() -> None:
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        # Release 1: legacy manifest without webgpu
        r1 = root / 'releases' / 'r1'
        r1.mkdir(parents=True)
        old_host = r1 / 'host.111111111111.js'
        old_host.write_bytes(b'legacy-js-1')
        old_host.with_name(old_host.name + '.gzb').write_bytes(gzip.compress(b'legacy-js-1'))
        (r1 / 'manifest.json').write_text(json.dumps({
            'host': {'u': './host.111111111111.js', 'gz': './host.111111111111.js.gzb'},
            'deltas': {},
        }))
        os.utime(r1, (1000, 1000))

        # Release 2: has webgpu
        r2 = root / 'releases' / 'r2'
        make_fake_release(r2, 'v2')
        m2 = deploy.prepare_release(root, r2)
        # The boot page and content-hashed assets must not record the packaging time.
        for name in ('index.html.gz', m2['wasm']['gz'], m2['host']['u'] + '.gz'):
            assert (r2 / name).read_bytes()[4:8] == bytes(4), name
        os.utime(r2, (2000, 2000))

        # Release 3: has webgpu
        r3 = root / 'releases' / 'r3'
        make_fake_release(r3, 'v3')
        m3 = deploy.prepare_release(root, r3)
        os.utime(r3, (3000, 3000))

        # Release 4: latest
        r4 = root / 'releases' / 'r4'
        f4 = make_fake_release(r4, 'v4')
        m4 = deploy.prepare_release(root, r4)

        assert 'webgpu' in m4
        wgpu_sha = hashlib.sha256(f4['host_webgpu.js']).hexdigest()
        h12 = wgpu_sha[:12]
        assert m4['webgpu']['h'] == h12
        assert m4['webgpu']['u'] == f'./host_webgpu.{h12}.js'
        assert m4['webgpu']['gz'] == f'./host_webgpu.{h12}.js.gzb'
        assert m4['webgpu']['b'] == len(f4['host_webgpu.js'])
        for suffix in ('', '.gz', '.gzb', '.br'):
            assert (r4 / f'host_webgpu.{h12}.js{suffix}').is_file(), f'missing suffix {suffix}'
        assert gzip.decompress((r4 / f'host_webgpu.{h12}.js.gzb').read_bytes()) == f4['host_webgpu.js']

        # Non-recursive retention: r3 and r2 webgpu retained (hard-linked), r1 NOT retained
        w2_name = m2['webgpu']['u'][2:]
        w3_name = m3['webgpu']['u'][2:]
        for wname, src_dir in ((w2_name, r2), (w3_name, r3)):
            for suf in ('', '.gz', '.gzb', '.br'):
                dst = r4 / (wname + suf)
                src = src_dir / (wname + suf)
                assert dst.is_file(), f'missing retained {dst.name}'
                assert dst.stat().st_ino == src.stat().st_ino, f'expected hard link for {dst.name}'
        assert not (r4 / 'host.111111111111.js').exists(), 'r1 should not be retained'

        html = (r4 / 'index.html').read_text('utf-8')
        assert 'WebGPU or WebGL2' in html
        assert f'host_webgpu.{h12}.js' in html
        assert 'id="pg-shell"' in html
        assert 'id="boot"' not in html
        assert 'Loading runtime' not in html
        assert f'rel="preload" href="{m4["host"]["u"]}" as="script"' in html
        assert f'rel="modulepreload" href="{m4["rt"]["u"]}"' in html
        assert f'rel="modulepreload" href="{m4["bridge"]["u"]}"' in html
    print('PASS: test_python_packaging_and_retention')


def test_boot_js_edge_cases() -> None:
    node = shutil.which('node')
    assert node, 'node required'
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        r = root / 'releases' / 'r1'
        f = make_fake_release(r, 'v1')
        m = deploy.prepare_release(root, r)
        html = (r / 'index.html').read_text('utf-8')
        script_m = re.search(r'<script>([\s\S]*?)</script>', html)
        assert script_m
        boot_js = script_m.group(1)

        # Build a clean Node VM harness that exercises boot_js across edge cases
        # with native same-origin <script> tags (zero Blob / createObjectURL).
        harness = r"""
const vm = require('vm');
const assert = require('assert');

const bootJs = process.env.BOOT_JS;
const hostEntry = JSON.parse(process.env.HOST_ENTRY);
const wgpuEntry = JSON.parse(process.env.WGPU_ENTRY);
const hostCode = Buffer.from(process.env.HOST_B64, 'base64').toString('utf8');
const wgpuCode = Buffer.from(process.env.WGPU_B64, 'base64').toString('utf8');

async function runCase(name, opts) {
  const execOrder = [];
  const scriptSrcs = [];

  const listeners = {};
  const ctxObj = {
    URL,
    URLSearchParams,
    Uint8Array,
    ArrayBuffer,
    Error,
    Promise,
    CustomEvent: class { constructor(t, d) { this.type = t; this.detail = d?.detail; } },
    Event: class {},
    AbortController,
    performance: { now: () => 0 },
    setTimeout: (fn, ms) => {
      if (opts.instantAbortMs && ms === opts.instantAbortMs) {
        return setTimeout(fn, 15);
      }
      return setTimeout(fn, ms);
    },
    clearTimeout,
    queueMicrotask,
    console,
    location: { href: 'https://example.com/invar-component/' + (opts.search || ''), search: opts.search || '', hash: '', reload() {} },
    WebAssembly: { RuntimeError: class {}, CompileError: class {}, LinkError: class {}, async compile() { return {}; }, async instantiate() { return { exports: {} }; } },
    addEventListener(t, fn) { (listeners[t] ||= []).push(fn); },
    removeEventListener() {},
    dispatchEvent() {},
    document: {
      readyState: 'loading',
      documentElement: { className: '', dataset: {}, appendChild(el) { handleScript(el); } },
      head: { appendChild(el) { handleScript(el); } },
      getElementById() { return null; },
      querySelector() { return null; },
      addEventListener() {},
      createElement(tag) { return { tag, src: '', onload: null, onerror: null, remove() {} }; },
    },
  };

  if (opts.orientation !== undefined) ctxObj.orientation = opts.orientation;
  ctxObj.window = ctxObj;
  ctxObj.globalThis = ctxObj;
  ctxObj.navigator = opts.navigator;

  let resolveHostDone;
  const hostDone = new Promise(r => { resolveHostDone = r; });

  function handleScript(el) {
    scriptSrcs.push(el.src);
    const isWgpu = el.src.includes('host_webgpu');
    const isHost = el.src.includes('host.') && !isWgpu;
    if (isWgpu) {
      if (opts.wgpuStall) return; // never fires onload/onerror -> triggers timeout fallback
      const run = () => {
        if (opts.wgpu404 || opts.wgpuScriptError) {
          el.onerror && el.onerror(new Error('load error'));
          return;
        }
        execOrder.push('webgpu');
        vm.runInContext(wgpuCode, ctx);
        el.onload && el.onload();
      };
      if (opts.wgpuDelayMs) setTimeout(run, opts.wgpuDelayMs);
      else queueMicrotask(run);
    } else if (isHost) {
      const run = () => {
        execOrder.push('host');
        vm.runInContext(hostCode, ctx);
        el.onload && el.onload();
        resolveHostDone();
      };
      if (opts.hostDelayMs) setTimeout(run, opts.hostDelayMs);
      else queueMicrotask(run);
    }
  }

  ctxObj.fetch = async (url) => {
    const u = String(url);
    if (u.includes('invar_playground')) {
      return { ok: true, status: 200, headers: { get: () => 'application/wasm' }, async arrayBuffer() { return Buffer.from('\0asm\x01\x00\x00\x00'); } };
    }
    return { ok: false, status: 404 };
  };

  let codeToRun = bootJs;
  if (opts.stripWebgpuManifest) {
    codeToRun = codeToRun.replace(/,"?webgpu"?:\{[^}]+\}/, '');
  }
  const ctx = vm.createContext(ctxObj);
  const emptyMod = new vm.SyntheticModule(['createPionRuntime', 'attachHostBridge'], function() {}, { context: ctx });
  await emptyMod.link(() => {});
  await emptyMod.evaluate();
  vm.runInContext(codeToRun, ctx, { importModuleDynamically: async () => emptyMod });
  await Promise.race([hostDone, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout waiting host in ' + name + ' exec=' + JSON.stringify(execOrder) + ' scripts=' + JSON.stringify(scriptSrcs))), 500))]);
  await new Promise(r => setTimeout(r, 15));

  opts.check({ ctxObj, execOrder, scriptSrcs });
  console.log('  PASS:', name);
}

const desktopGpu = { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', platform: 'MacIntel', maxTouchPoints: 0, gpu: { requestAdapter: async () => ({}) } };
const desktopNoGpu = { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', platform: 'MacIntel', maxTouchPoints: 0 };

(async () => {
  // 1. Desktop cold: webgpu executes strictly BEFORE host even when webgpu is slower; native same-origin URL (no blob:)
  await runCase('desktop (webgpu slower, native same-origin script)', {
    navigator: desktopGpu,
    wgpuDelayMs: 25,
    hostDelayMs: 1,
    check({ ctxObj, execOrder, scriptSrcs }) {
      assert.strictEqual(ctxObj.__invarWebgpuUrl, wgpuEntry.u);
      assert.deepStrictEqual(execOrder, ['webgpu', 'host']);
      assert.strictEqual(ctxObj.__mbhost.sawPending, true);
      assert.strictEqual(ctxObj.__perf.webgpuSource, 'http');
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 1);
      assert.ok(scriptSrcs.every(u => !u.startsWith('blob:')));
    },
  });

  // 2. Desktop no GPU: 0 scripts for webgpu
  await runCase('desktop no navigator.gpu', {
    navigator: desktopNoGpu,
    check({ ctxObj, execOrder, scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 0);
      assert.deepStrictEqual(execOrder, ['host']);
      assert.strictEqual(ctxObj.__perf.webgpuSource, '');
    },
  });

  // 3. Explicit ?INVAR_WEB_BACKEND=webgl2 and ?MBUI_WEB_BACKEND=webgl2
  for (const param of ['?INVAR_WEB_BACKEND=webgl2', '?MBUI_WEB_BACKEND=webgl2']) {
    await runCase('explicit ' + param, {
      navigator: desktopGpu,
      search: param,
      check({ execOrder, scriptSrcs }) {
        assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 0);
        assert.deepStrictEqual(execOrder, ['host']);
      },
    });
  }

  // 4. Mobile browsers: 0 bytes for webgpu
  const mobiles = [
    ['iPhone', { userAgent: 'iPhone OS 26_0', platform: 'iPhone', maxTouchPoints: 5, gpu: { requestAdapter: async () => ({}) } }],
    ['Android', { userAgent: 'Linux; Android 16', platform: 'Linux armv8l', maxTouchPoints: 5, gpu: { requestAdapter: async () => ({}) } }],
    ['iPad desktop mode', { userAgent: 'Macintosh; Intel Mac OS X 10_15_7', platform: 'MacIntel', maxTouchPoints: 5, gpu: { requestAdapter: async () => ({}) } }],
    ['Android desktop mode', { userAgent: 'X11; Linux x86_64', platform: 'Linux aarch64', maxTouchPoints: 5, gpu: { requestAdapter: async () => ({}) } }],
    ['userAgentData.mobile', { userAgent: 'Mozilla/5.0', platform: '', userAgentData: { mobile: true, platform: '' }, maxTouchPoints: 0, gpu: { requestAdapter: async () => ({}) } }],
    ['window.orientation + touch on Linux', { userAgent: 'X11; Linux x86_64', platform: 'Linux x86_64', maxTouchPoints: 2, gpu: { requestAdapter: async () => ({}) } }, 0],
  ];
  for (const [label, nav, ori] of mobiles) {
    await runCase('mobile skip: ' + label, {
      navigator: nav,
      orientation: ori,
      check({ execOrder, scriptSrcs }) {
        assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 0);
        assert.deepStrictEqual(execOrder, ['host']);
      },
    });
  }

  // 5. Desktop false-positive guards: MUST still load webgpu
  await runCase('desktop Win32 touch Tablet PC 2.0', {
    navigator: { userAgent: 'Windows NT 10.0; Tablet PC 2.0', platform: 'Win32', maxTouchPoints: 10, gpu: { requestAdapter: async () => ({}) } },
    orientation: 0,
    check({ scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 1);
    },
  });
  await runCase('desktop Linux non-touch with orientation', {
    navigator: { userAgent: 'X11; Linux x86_64', platform: 'Linux x86_64', maxTouchPoints: 0, gpu: { requestAdapter: async () => ({}) } },
    orientation: 0,
    check({ scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 1);
    },
  });

  // 6. Safari desktop auto-fallback (0 bytes), plus explicit override & Chrome/Edge/Electron/Firefox guards
  await runCase('Safari desktop skip (0 bytes)', {
    navigator: { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Safari/605.1.15', platform: 'MacIntel', maxTouchPoints: 0, gpu: { requestAdapter: async () => ({}) } },
    check({ execOrder, scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 0);
      assert.deepStrictEqual(execOrder, ['host']);
    },
  });
  await runCase('WKWebView desktop without Safari token skip (0 bytes)', {
    navigator: { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) ExampleApp/1.0', platform: 'MacIntel', maxTouchPoints: 0, gpu: { requestAdapter: async () => ({}) } },
    check({ execOrder, scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 0);
      assert.deepStrictEqual(execOrder, ['host']);
    },
  });
  await runCase('Safari desktop explicit ?INVAR_WEB_BACKEND=webgpu', {
    navigator: { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Safari/605.1.15', platform: 'MacIntel', maxTouchPoints: 0, gpu: { requestAdapter: async () => ({}) } },
    search: '?INVAR_WEB_BACKEND=webgpu',
    check({ execOrder, scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 1);
      assert.deepStrictEqual(execOrder, ['webgpu', 'host']);
    },
  });
  for (const [label, ua] of [
    ['Chrome', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36'],
    ['Edge', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36 Edg/159.0.0.0'],
    ['Electron', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) MyApp/1.0 Electron/35.0 Safari/537.36'],
    ['Firefox', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:140.0) Gecko/20100101 Firefox/140.0'],
  ]) {
    await runCase('desktop browser allowed: ' + label, {
      navigator: { userAgent: ua, platform: 'MacIntel', maxTouchPoints: 0, gpu: { requestAdapter: async () => ({}) } },
      check({ scriptSrcs }) {
        assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 1);
      },
    });
  }

  // 7. Mobile explicit ?INVAR_WEB_BACKEND=webgpu overrides auto-fallback
  await runCase('mobile explicit ?INVAR_WEB_BACKEND=webgpu', {
    navigator: { userAgent: 'iPhone OS 26_0', platform: 'iPhone', maxTouchPoints: 5, gpu: { requestAdapter: async () => ({}) } },
    search: '?INVAR_WEB_BACKEND=webgpu',
    check({ execOrder, scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 1);
      assert.deepStrictEqual(execOrder, ['webgpu', 'host']);
    },
  });

  // 8. host_webgpu 404 / error: fallback recorded, host still boots cleanly
  await runCase('host_webgpu 404 fallback', {
    navigator: desktopGpu,
    wgpu404: true,
    check({ ctxObj, execOrder }) {
      assert.deepStrictEqual(execOrder, ['host']);
      assert.strictEqual(ctxObj.__mbhost.sawPending, false);
      assert.strictEqual(ctxObj.__perf.webgpuSource, 'fallback');
    },
  });

  // 9. host_webgpu stall timeout: aborts and host still boots
  await runCase('host_webgpu timeout fallback', {
    navigator: desktopGpu,
    wgpuStall: true,
    instantAbortMs: 2500,
    check({ ctxObj, execOrder }) {
      assert.deepStrictEqual(execOrder, ['host']);
      assert.strictEqual(ctxObj.__mbhost.sawPending, false);
      assert.strictEqual(ctxObj.__perf.webgpuSource, 'fallback');
    },
  });

  // 10. Throwing navigator.gpu getter: caught, host boots
  const badNav = {};
  Object.defineProperty(badNav, 'gpu', { get() { throw new Error('blocked'); } });
  await runCase('throwing navigator.gpu getter', {
    navigator: badNav,
    check({ execOrder, scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 0);
      assert.deepStrictEqual(execOrder, ['host']);
    },
  });

  // 11. Manifest without webgpu key: safe
  await runCase('manifest without webgpu key', {
    navigator: desktopGpu,
    stripWebgpuManifest: true,
    check({ ctxObj, execOrder, scriptSrcs }) {
      assert.strictEqual(scriptSrcs.filter(u => u.includes('host_webgpu')).length, 0);
      assert.strictEqual(ctxObj.__invarWebgpuUrl, undefined);
      assert.deepStrictEqual(execOrder, ['host']);
    },
  });
})();
"""
        import base64
        env = dict(os.environ)
        env.update({
            'BOOT_JS': boot_js,
            'HOST_ENTRY': json.dumps(m['host']),
            'WGPU_ENTRY': json.dumps(m['webgpu']),
            'HOST_B64': base64.b64encode(f['host.js']).decode(),
            'WGPU_B64': base64.b64encode(f['host_webgpu.js']).decode(),
        })
        res = subprocess.run([node, '--experimental-vm-modules', '-e', harness], env=env, capture_output=True, text=True)
        print(res.stdout, end='')
        if res.returncode != 0:
            print(res.stderr)
            raise SystemExit(res.returncode)
    print('PASS: test_boot_js_edge_cases')


if __name__ == '__main__':
    test_python_packaging_and_retention()
    test_boot_js_edge_cases()
