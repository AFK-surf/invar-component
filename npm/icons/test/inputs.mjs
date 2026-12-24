import assert from "node:assert/strict";
import { icon } from "@invar-ui/icons/data/square";
import { icon as other } from "@invar-ui/icons/data/heart";
import { renderIconData as data, renderIconSvg as svg, resolveVariant, invarPen } from "@invar-ui/icons/svg";

const invalid = [null, true, [], {}, "constructor", "__proto__", "unknown", Symbol(), 0, -1, NaN, Infinity];
for (const value of invalid) {
  assert.deepEqual(resolveVariant({ manner: value }), resolveVariant());
  const options = { manner: "athletic", corner: value, stroke: value, fill: value, stance: value };
  assert.deepEqual(resolveVariant(options), resolveVariant({ manner: "athletic" }));
  assert.equal(svg(icon, options), svg(icon, { manner: "athletic" }));
  assert.equal(svg(icon, { corner: value, stroke: value }), svg(icon));
  assert.equal(invarPen(value, 24), 0);
  assert.equal(invarPen(2, value), 0);
  if (typeof value !== "string") assert.equal(svg(icon, { color: value }), svg(icon));
}
for (const size of [...invalid, "24", 0.004]) {
  const result = data(icon, { size });
  assert.ok(Object.isFrozen(result) && Object.isFrozen(result.paths));
  assert.deepEqual(result, { strokeWidth: 0, paths: [] });
  assert.equal(svg(icon, { size }), "");
}
assert.ok(svg(icon, { color: "&\"'<>" }).includes("&amp;&quot;&apos;&lt;&gt;"));
assert.match(svg(icon, { size: 13.333 }), /width="13.33" height="13.33" viewBox="0 0 13.33 13.33"/);
for (const stroke of [1, 1.5, 2]) assert.equal(svg(icon, { stroke }), svg(icon, { stroke: String(stroke) }));
const sameName = { ...other, name: icon.name };
assert.equal(svg(sameName), svg(other));
assert.notEqual(svg(sameName), svg(icon));
const filled = { fill: "filled" };
const partner = { ...icon, filled: other };
assert.notEqual(data(partner, filled), data(icon, filled));
assert.notEqual(
  data(partner, filled),
  data({ ...partner, filled: { ...other, solid: !other.solid } }, filled),
);
assert.notEqual(data(icon), data({ ...icon, solid: !icon.solid }));
const get = (i) => data(icon, { size: 100 + i });
const hot = get(0),
  cold = get(1);
for (let i = 2; i < 256; i++) get(i);
assert.equal(get(0), hot);
get(256);
assert.equal(get(0), hot);
assert.notEqual(get(1), cold);

import { renderIconSprite as sprite } from "@invar-ui/icons/svg";
import { defineInvarIcon, renderIconElement } from "@invar-ui/icons/web-component";
assert.throws(() => import.meta.resolve("vue"));
assert.throws(() => import.meta.resolve("react"));
assert.equal(defineInvarIcon(), undefined);
assert.equal(sprite([]), "");
assert.equal(sprite([{ ...icon, rail: "" }]), "");
for (const size of [...invalid, "24", 0.004]) assert.equal(sprite([icon], { size }), "");
const sheet = sprite([icon, sameName, other], { prefix: null, size: 13.333, fill: "filled" });
assert.equal(sheet.match(/<symbol /g).length, 2);
assert.match(sheet, /id="invar-icon-square" viewBox="0 0 13.33 13.33"/);
assert.match(sheet, /fill="currentColor" stroke="none"/);
const attack = '&"\'<>"><script>';
const escaped = "&amp;&quot;&apos;&lt;&gt;&quot;&gt;&lt;script&gt;";
assert.ok(sprite([{ ...icon, name: attack }], { prefix: attack }).includes('id="' + escaped + escaped + '"'));

// A minimal DOM with a failing HTML sink. Exercise lifecycle calls explicitly.
let beforeUpgrade;
class Element {
  children = [];
  attributes = new Map();
  constructor(name) {
    if (new.target !== Element && beforeUpgrade) {
      for (const [key, value] of Object.entries(beforeUpgrade))
        Object.defineProperty(this, key, { value, configurable: true });
    }
    this.localName = name;
    this.ownerDocument = doc;
  }
  set innerHTML(_) {
    assert.fail("HTML sink");
  }
  getAttribute(key) {
    return this.attributes.get(key) ?? null;
  }
  setAttribute(key, value) {
    assert.equal(beforeUpgrade, undefined, "constructor must not change attributes or children");
    this.attributes.set(key, String(value));
    if (this.constructor.observedAttributes?.includes(key)) this.attributeChangedCallback(key);
  }
  removeAttribute(key) {
    assert.equal(beforeUpgrade, undefined, "constructor must not change attributes or children");
    if (this.attributes.delete(key) && this.constructor.observedAttributes?.includes(key))
      this.attributeChangedCallback(key);
  }
  appendChild(child) {
    assert.equal(beforeUpgrade, undefined, "constructor must not change attributes or children");
    this.children.push(child);
  }
  replaceChildren(...children) {
    assert.equal(beforeUpgrade, undefined, "constructor must not change attributes or children");
    this.children = children;
  }
  attachShadow({ mode }) {
    assert.equal(mode, "open");
    return (this.shadowRoot = new Element("shadow"));
  }
}
const doc = {
  createElementNS(ns, name) {
    assert.equal(ns, "http://www.w3.org/2000/svg");
    return new Element(name);
  },
  createElement(name) {
    assert.equal(name, "style");
    return new Element(name);
  },
};
for (const size of invalid) assert.equal(renderIconElement(doc, icon, { size }).getAttribute("width"), "24");
const registry = new Map();
registry.define = (name, ctor) => {
  assert.ok(!registry.has(name));
  registry.set(name, ctor);
};
globalThis.HTMLElement = Element;
assert.throws(() => defineInvarIcon([], { tagName: "bad", registry }), TypeError);
const Icon = defineInvarIcon([icon], { registry });
const el = new Icon();
el.connectedCallback();
const nodes = () => el.shadowRoot.children;
const root = () => nodes().at(-1);
el.setAttribute("name", attack);
assert.equal(nodes().length, 0);
el.setAttribute("name", "heart");
assert.equal(defineInvarIcon({ heart: other }, { registry }), Icon);
assert.equal(nodes()[0].localName, "style");
assert.equal(root().getAttribute("aria-hidden"), "true");
el.setAttribute("title", attack);
el.setAttribute("color", attack);
assert.equal(root().children[0].textContent, attack);
assert.equal(root().getAttribute("stroke"), attack);
assert.equal(root().getAttribute("role"), "img");
assert.equal(root().getAttribute("aria-hidden"), null);
el.setAttribute("aria-label", "Favorite");
assert.equal(root().getAttribute("aria-label"), "Favorite");
el.setAttribute("size", "13.333");
assert.equal(root().getAttribute("width"), "13.33");
el.setAttribute("size", "NaN");
assert.equal(root().getAttribute("width"), "24");
el.icon = icon;
const axes = { manner: "technical", fill: "toned", stroke: "2", corner: "r3", stance: "leaning" };
for (const [key, value] of Object.entries(axes)) el.setAttribute(key, value);
assert.deepEqual(
  root()
    .children.slice(1)
    .map((p) => p.getAttribute("d")),
  data(icon, axes).paths.map((p) => p.d),
);
el.icon = null;
el.setAttribute("name", "unknown");
assert.equal(nodes().length, 0);
el.disconnectedCallback();
const Light = defineInvarIcon([icon], { tagName: "light-icon", registry, shadow: false });
const light = new Light();
light.setAttribute("name", "square");
light.connectedCallback();
assert.equal(light.children[0].localName, "svg");
assert.equal(light.shadowRoot, undefined);
light.disconnectedCallback();

Element.prototype.attachInternals = function () {
  return (this.internals = {});
};
const props = {
  name: "square",
  size: 16,
  corner: "r1",
  stroke: "1",
  fill: "toned",
  stance: "leaning",
  manner: "soft",
  color: "blue",
};
for (const Tag of [Icon, Light]) {
  beforeUpgrade = { ...props, icon: other };
  const upgraded = new Tag();
  beforeUpgrade = undefined;
  assert.equal(upgraded.attributes.size, 0);
  assert.equal(upgraded.children.length, 0);
  assert.equal(upgraded.icon, other);
  assert.ok(!Object.hasOwn(upgraded, "icon"));
  for (const [key, value] of Object.entries(props)) {
    assert.ok(!Object.hasOwn(upgraded, key));
    assert.equal(upgraded[key], String(value));
  }
  upgraded.size = 18;
  upgraded.setAttribute("color", "green");
  upgraded.connectedCallback();
  assert.equal(upgraded.size, "18");
  assert.equal(upgraded.color, "green");
  assert.equal(upgraded.getAttribute("name"), "square");
  const svg = () => (upgraded.shadowRoot ?? upgraded).children.at(-1);
  for (const [key, value] of Object.entries(props)) {
    upgraded[key] = null;
    assert.equal(upgraded.getAttribute(key), null);
    upgraded[key] = value;
    assert.equal(upgraded.getAttribute(key), String(value));
    upgraded[key] = undefined;
    assert.equal(upgraded[key], null);
  }
  upgraded.icon = null;
  upgraded.name = "square";
  assert.equal(svg().localName, "svg");
  for (const key of ["title", "aria-label", "aria-labelledby"]) {
    upgraded.setAttribute(key, "outside");
    assert.equal(upgraded.internals.role, "img");
    assert.equal(svg().getAttribute("role"), null);
    assert.equal(svg().getAttribute("aria-hidden"), "true");
    assert.ok(svg().children.every((c) => c.localName === "path"));
    upgraded.setAttribute("role", "button");
    assert.equal(upgraded.internals.role, null);
    assert.equal(upgraded.getAttribute("role"), "button");
    upgraded.removeAttribute("role");
    assert.equal(upgraded.internals.role, "img");
    upgraded.removeAttribute(key);
    assert.equal(upgraded.internals.role, null);
  }
  upgraded.icon = {};
  assert.equal(svg(), undefined);
  upgraded.disconnectedCallback();
}
assert.throws(() => defineInvarIcon([], { registry, shadow: false }), /shadow/);
const copy = await import(import.meta.resolve("@invar-ui/icons/web-component") + "?copy");
assert.notEqual(copy.defineInvarIcon, defineInvarIcon);
assert.equal(copy.defineInvarIcon({ alias: other }, { registry, tagName: "light-icon" }), Light);
light.name = "alias";
assert.equal(light.children[0].localName, "svg");
for (const item of [null, undefined, 0, "bad", {}, { rail: 7 }, { rail: "" }]) {
  assert.equal(sprite(item), "");
  assert.equal(sprite([item]), "");
  assert.equal(data(item).paths.length, 0);
  assert.equal(svg(item), "");
  defineInvarIcon(item, { registry });
  defineInvarIcon([item, { ...icon, name: null }], { registry });
  defineInvarIcon({ square: item }, { registry });
}
assert.equal(svg(icon, null), svg(icon));
assert.equal(sprite([icon], null), sprite([icon]));
assert.match(sheet, /width="0" height="0"/);
globalThis.CSSStyleSheet = class {
  replaceSync(text) {
    this.css = text;
  }
};
Element.prototype.adoptedStyleSheets = [];
const first = new Icon(),
  second = new Icon();
first.name = second.name = "square";
assert.equal(first.shadowRoot.children.length, 1);
assert.equal(first.shadowRoot.adoptedStyleSheets[0], second.shadowRoot.adoptedStyleSheets[0]);
assert.match(first.shadowRoot.adoptedStyleSheets[0].css, /:host/);
