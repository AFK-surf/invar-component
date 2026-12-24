import { num } from "./path.js";
import { validSize, renderIconData, type IconData, type IconOptions } from "./svg.js";

const ns = "http://www.w3.org/2000/svg";
export function renderIconElement(
  doc: Document,
  icon: IconData,
  options: IconOptions & { title?: string } = {},
): SVGSVGElement | null {
  const size = validSize(options.size) ? options.size : 24;
  const side = num(size);
  const color = typeof options.color === "string" ? options.color : "currentColor";
  const { paths, strokeWidth } = renderIconData(icon, { ...options, size });
  if (!paths.length) return null;
  const svg = doc.createElementNS(ns, "svg");
  svg.setAttribute("xmlns", ns);
  svg.setAttribute("width", side);
  svg.setAttribute("height", side);
  svg.setAttribute("viewBox", "0 0 " + side + " " + side);
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", color);
  svg.setAttribute("stroke-width", num(strokeWidth));
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  if (typeof options.title === "string" && options.title) {
    svg.setAttribute("role", "img");
    const title = doc.createElementNS(ns, "title");
    title.textContent = options.title;
    svg.appendChild(title);
  } else svg.setAttribute("aria-hidden", "true");
  for (const path of paths) {
    const node = doc.createElementNS(ns, "path");
    if (path.solid) {
      node.setAttribute("fill", color);
      node.setAttribute("stroke", "none");
      if (path.evenOdd) node.setAttribute("fill-rule", "evenodd");
    }
    if (path.opacity) node.setAttribute("opacity", path.opacity);
    node.setAttribute("d", path.d);
    svg.appendChild(node);
  }
  return svg;
}

type Collection = readonly IconData[] | Readonly<Record<string, IconData>>;
export interface InvarIconElement extends HTMLElement {
  icon: IconData | null | undefined;
  get name(): string | null;
  set name(value: string | null | undefined);
  get size(): string | null;
  set size(value: string | null | undefined | number);
  get corner(): string | null;
  set corner(value: string | null | undefined);
  get stroke(): string | null;
  set stroke(value: string | null | undefined);
  get fill(): string | null;
  set fill(value: string | null | undefined);
  get stance(): string | null;
  set stance(value: string | null | undefined);
  get manner(): string | null;
  set manner(value: string | null | undefined);
  get color(): string | null;
  set color(value: string | null | undefined);
}
type IconConstructor = new () => InvarIconElement;
const REGISTER = Symbol.for("invar-ui.icons.register");
type Registration = { add: (items: Collection) => void; shadow: boolean };
const reflected = ["name", "size", "corner", "stroke", "fill", "stance", "manner", "color"] as const;
const css = ":host{display:inline-flex;line-height:0;vertical-align:middle}svg{display:block}";
const sheets = new WeakMap<Document, CSSStyleSheet>();

function installStyle(root: ShadowRoot, doc: Document) {
  const Sheet = doc.defaultView?.CSSStyleSheet ?? globalThis.CSSStyleSheet;
  if (typeof Sheet?.prototype.replaceSync === "function" && "adoptedStyleSheets" in root) {
    let sheet = sheets.get(doc);
    if (!sheet) {
      sheet = new Sheet();
      sheet.replaceSync(css);
      sheets.set(doc, sheet);
    }
    root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
    return;
  }
  const style = doc.createElement("style");
  style.textContent = css;
  return style;
}

export function defineInvarIcon(
  icons: Collection = [],
  options: { tagName?: string; registry?: CustomElementRegistry; shadow?: boolean } = {},
): IconConstructor | undefined {
  const { tagName = "invar-icon", registry = globalThis.customElements, shadow = true } = options;
  if (typeof HTMLElement === "undefined" || !registry) return;
  if (typeof tagName !== "string" || !/^[a-z][a-z0-9._-]*-[a-z0-9._-]*$/.test(tagName))
    throw new TypeError("Expected a lowercase custom element name containing a hyphen");
  const existing = registry.get(tagName);
  if (existing) {
    const registration = (existing as CustomElementConstructor & { [REGISTER]?: Registration })[REGISTER];
    if (!registration) throw new Error(tagName + " is already defined by another component");
    if (options.shadow !== undefined && shadow !== registration.shadow)
      throw new Error(tagName + " already registered with shadow=" + registration.shadow);
    registration.add(icons);
    return existing as IconConstructor;
  }
  const catalog = new Map<string, IconData>();
  const connected = new Set<InvarIcon>();
  function add(items: Collection) {
    if (!items || typeof items !== "object") return;
    const changed = new Set<string>();
    for (const [key, icon] of Object.entries(items)) {
      if (!icon || typeof icon !== "object" || typeof icon.rail !== "string" || !icon.rail) continue;
      const name = Array.isArray(items) ? icon.name : key;
      if (typeof name !== "string" || !name) continue;
      catalog.set(name, icon);
      changed.add(name);
    }
    for (const element of connected) {
      if (!element.icon && changed.has(element.getAttribute("name") ?? "")) element.draw();
    }
  }
  class InvarIcon extends HTMLElement implements InvarIconElement {
    static observedAttributes = [...reflected, "title", "aria-label", "aria-labelledby", "role"];
    #value?: IconData;
    #pending = new Map<string, string | null>();
    #internals = this.attachInternals?.();
    #root: ShadowRoot | HTMLElement;
    #style?: HTMLStyleElement;
    constructor() {
      super();
      if (Object.hasOwn(this, "icon")) {
        this.#value = this.icon ?? undefined;
        Reflect.deleteProperty(this, "icon");
      }
      for (const key of reflected) {
        if (!Object.hasOwn(this, key)) continue;
        const value = this[key];
        Reflect.deleteProperty(this, key);
        this.#pending.set(key, value == null ? null : String(value));
      }
      if (shadow) {
        const root = this.attachShadow({ mode: "open" });
        this.#root = root;
        this.#style = installStyle(root, this.ownerDocument);
      } else this.#root = this;
    }
    #read(key: string) {
      return this.#pending.has(key) ? this.#pending.get(key)! : this.getAttribute(key);
    }
    #reflect(key: string, value: string | number | null | undefined) {
      this.#pending.delete(key);
      if (value == null) this.removeAttribute(key);
      else this.setAttribute(key, String(value));
    }
    get name(): string | null {
      return this.#read("name");
    }
    set name(value: string | null | undefined) {
      this.#reflect("name", value);
    }
    get size(): string | null {
      return this.#read("size");
    }
    set size(value: string | null | undefined | number) {
      this.#reflect("size", value);
    }
    get corner(): string | null {
      return this.#read("corner");
    }
    set corner(value: string | null | undefined) {
      this.#reflect("corner", value);
    }
    get stroke(): string | null {
      return this.#read("stroke");
    }
    set stroke(value: string | null | undefined) {
      this.#reflect("stroke", value);
    }
    get fill(): string | null {
      return this.#read("fill");
    }
    set fill(value: string | null | undefined) {
      this.#reflect("fill", value);
    }
    get stance(): string | null {
      return this.#read("stance");
    }
    set stance(value: string | null | undefined) {
      this.#reflect("stance", value);
    }
    get manner(): string | null {
      return this.#read("manner");
    }
    set manner(value: string | null | undefined) {
      this.#reflect("manner", value);
    }
    get color(): string | null {
      return this.#read("color");
    }
    set color(value: string | null | undefined) {
      this.#reflect("color", value);
    }
    get icon() {
      return this.#value;
    }
    set icon(value: IconData | null | undefined) {
      this.#value = value ?? undefined;
      this.draw();
    }
    connectedCallback() {
      for (const [key, value] of this.#pending) this.#reflect(key, value);
      connected.add(this);
      this.draw();
    }
    disconnectedCallback() {
      connected.delete(this);
    }
    attributeChangedCallback(name: string) {
      this.#pending.delete(name);
      this.draw();
    }
    draw() {
      const attr = (name: string) => this.getAttribute(name) ?? this.#pending.get(name) ?? undefined;
      if (this.#internals) this.#internals.role = null;
      const icon = this.icon ?? catalog.get(attr("name") ?? "");
      if (!icon) {
        this.#root.replaceChildren();
        return;
      }
      // resolveVariant validates each string from markup against the supported axes.
      const axes = Object.fromEntries(
        ["corner", "stroke", "fill", "stance", "manner"].map((key) => [key, attr(key)]),
      );
      const svg = renderIconElement(this.ownerDocument, icon, {
        ...axes,
        size: Number(attr("size")),
        color: attr("color"),
        title: this.#internals ? undefined : attr("title"),
      });
      if (!svg) {
        this.#root.replaceChildren();
        return;
      }
      // An external label ID cannot be resolved inside a shadow root.
      // Let the host own the accessible name and expose only one image.
      if (this.#internals) {
        if (!attr("role") && (attr("aria-label") || attr("aria-labelledby") || attr("title")))
          this.#internals.role = "img";
        svg.removeAttribute("role");
        svg.setAttribute("aria-hidden", "true");
      } else
        for (const key of ["aria-label", "aria-labelledby"]) {
          const label = attr(key);
          if (label) {
            svg.removeAttribute("aria-hidden");
            svg.setAttribute("role", "img");
            svg.setAttribute(key, label);
          }
        }
      if (this.#style) this.#root.replaceChildren(this.#style, svg);
      else this.#root.replaceChildren(svg);
    }
  }
  add(icons);
  Object.defineProperty(InvarIcon, REGISTER, { value: { add, shadow } });
  registry.define(tagName, InvarIcon);
  return InvarIcon;
}
