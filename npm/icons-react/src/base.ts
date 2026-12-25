import * as ReactNS from "react";
import type { ForwardRefExoticComponent, MemoExoticComponent, ReactElement, ReactNode, RefAttributes, SVGProps } from "react";

const _reactDefault = (ReactNS as unknown as { default?: typeof ReactNS }).default;
const React = (_reactDefault?.createElement ? _reactDefault : ReactNS) as typeof ReactNS;

export type InvarIconMode = "masked" | "raw";

export type InvarIconBaseProps = {
  size?: string | number;
  color?: string;
  ariaHidden?: boolean;
  mode?: InvarIconMode;
  maskId?: string;
  title?: string;
} & Omit<SVGProps<SVGSVGElement>, "children">;

export type InvarIconBaseInternalProps = InvarIconBaseProps & {
  defaultLabel?: string;
  viewBoxSize?: number;
  children?: ReactNode;
};

/** Compact static path tuple: `[d, flags, opacity?]` where `flags & 1` = solid fill, `flags & 2` = evenodd fillRule. */
export type StaticPathTuple = readonly [d: string, flags: number, opacity?: string];

export type StaticIconComponent = MemoExoticComponent<
  ForwardRefExoticComponent<InvarIconBaseProps & RefAttributes<SVGSVGElement>>
> & {
  iconName: string;
};

export function normalizeSize(size: unknown): string {
  if (typeof size === "number") {
    if (!Number.isFinite(size) || size <= 0 || size > 1e6) return "24px";
    const rounded = Number(size.toFixed(4));
    return rounded > 0 ? `${rounded}px` : "24px";
  }
  if (typeof size === "string") {
    const trimmed = size.trim();
    return trimmed.length > 0 ? trimmed : "24px";
  }
  return "24px";
}

/** Injective XML/CSS-safe sanitizer for mask IDs: `_` -> `__`, any non-`[A-Za-z0-9-]` -> `_x<hex>_`. */
export function sanitizeMaskId(raw: string): string {
  return raw.replace(/[^A-Za-z0-9-]/g, (ch) =>
    ch === "_" ? "__" : `_x${ch.codePointAt(0)!.toString(16)}_`,
  );
}

const SEQ_SYM = Symbol.for("@invar-icons-react/seq");

function nextGlobalSeq(): number {
  const g = globalThis as Record<symbol, number | undefined>;
  const next = (g[SEQ_SYM] ?? 0) + 1;
  g[SEQ_SYM] = next;
  return next;
}

function safeUseId(): string {
  try {
    return (React as { useId: () => string }).useId();
  } catch {
    return `rsc-${nextGlobalSeq()}`;
  }
}

export function buildPathElements(
  paths: readonly StaticPathTuple[],
  strokeWidth: number,
  ink: "#fff" | "currentColor" = "currentColor",
): ReactElement[] {
  const out: ReactElement[] = new Array(paths.length);
  for (let i = 0; i < paths.length; i++) {
    const [d, flags, opacity] = paths[i];
    const solid = (flags & 1) !== 0;
    const evenOdd = (flags & 2) !== 0;
    if (solid) {
      out[i] = React.createElement("path", {
        key: i,
        d,
        fill: ink,
        fillRule: evenOdd ? "evenodd" : undefined,
        opacity,
      });
    } else {
      out[i] = React.createElement("path", {
        key: i,
        d,
        fill: "none",
        stroke: ink,
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        opacity,
      });
    }
  }
  return out;
}

function renderSvgElement(
  props: InvarIconBaseInternalProps,
  ref: React.ForwardedRef<SVGSVGElement>,
  instanceUid: string | null,
): ReactElement {
  const {
    size,
    color,
    ariaHidden,
    mode = "masked",
    maskId,
    title,
    defaultLabel,
    viewBoxSize = 24,
    children,
    style,
    role,
    "aria-hidden": ariaHiddenAttr,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    ...rest
  } = props;

  const resolvedSize = normalizeSize(size);
  const vb = typeof viewBoxSize === "number" && Number.isFinite(viewBoxSize) && viewBoxSize > 0 ? viewBoxSize : 24;

  const hasColor = typeof color === "string" && color.trim().length > 0;
  // Strict CSP: when `color` is passed without `style`, use native SVG `color` presentation attribute (zero inline `style`).
  const svgColorAttr = hasColor && style === undefined ? color : undefined;
  const mergedStyle = style !== undefined ? (hasColor ? { color, ...style } : style) : undefined;

  const hasTitle = typeof title === "string" && title.length > 0;
  const hasAriaLabel =
    (typeof ariaLabel === "string" && ariaLabel.length > 0) ||
    (typeof ariaLabelledBy === "string" && ariaLabelledBy.length > 0);

  let finalAriaHidden: boolean | "true" | "false" | undefined;
  let finalRole: string | undefined = role;
  let renderedTitle: string | undefined;

  const explicitHidden = ariaHiddenAttr !== undefined ? ariaHiddenAttr : ariaHidden;

  if (explicitHidden === true || explicitHidden === "true") {
    finalAriaHidden = true;
    finalRole = undefined;
    renderedTitle = undefined;
  } else if (explicitHidden === false || explicitHidden === "false") {
    finalAriaHidden = false;
    if (finalRole === undefined) finalRole = "img";
    if (hasTitle) {
      renderedTitle = title;
    } else if (!hasAriaLabel && typeof defaultLabel === "string" && defaultLabel.length > 0) {
      renderedTitle = defaultLabel;
    }
  } else {
    if (hasTitle || hasAriaLabel) {
      finalAriaHidden = undefined;
      if (finalRole === undefined) finalRole = "img";
      if (hasTitle) renderedTitle = title;
    } else {
      finalAriaHidden = true;
      finalRole = undefined;
      renderedTitle = undefined;
    }
  }

  const useMask = mode !== "raw" && typeof maskId === "string" && maskId.length > 0;
  let content: ReactNode;
  if (useMask) {
    const cleanMaskBase = sanitizeMaskId(maskId);
    const uid = instanceUid ? `${cleanMaskBase}-${sanitizeMaskId(instanceUid)}` : cleanMaskBase;
    content = [
      React.createElement(
        "mask",
        {
          key: "m",
          id: uid,
          maskUnits: "userSpaceOnUse",
          x: 0,
          y: 0,
          width: vb,
          height: vb,
        },
        React.createElement("rect", { width: vb, height: vb, fill: "#000", stroke: "none" }),
        React.createElement("g", { fill: "none" }, children),
      ),
      React.createElement("rect", {
        key: "r",
        width: vb,
        height: vb,
        fill: "currentColor",
        stroke: "none",
        mask: `url(#${uid})`,
      }),
    ];
  } else {
    content = children;
  }

  const svgProps: Record<string, unknown> = {
    xmlns: "http://www.w3.org/2000/svg",
    width: resolvedSize,
    height: resolvedSize,
    viewBox: `0 0 ${vb} ${vb}`,
    fill: "none",
  };
  for (const [k, v] of Object.entries(rest)) {
    if (v !== undefined) svgProps[k] = v;
  }
  svgProps.ref = ref;
  if (svgColorAttr !== undefined) svgProps.color = svgColorAttr;
  if (mergedStyle !== undefined) svgProps.style = mergedStyle;
  if (finalRole !== undefined) svgProps.role = finalRole;
  if (finalAriaHidden !== undefined) svgProps["aria-hidden"] = finalAriaHidden;
  if (ariaLabel !== undefined) svgProps["aria-label"] = ariaLabel;
  if (ariaLabelledBy !== undefined) svgProps["aria-labelledby"] = ariaLabelledBy;

  return React.createElement(
    "svg",
    svgProps,
    renderedTitle !== undefined ? React.createElement("title", null, renderedTitle) : null,
    content,
  );
}

type BaseComponentType = ForwardRefExoticComponent<InvarIconBaseInternalProps & RefAttributes<SVGSVGElement>>;

function createInvarIconBase(): BaseComponentType {
  const hasUseId = typeof (React as { useId?: unknown }).useId === "function";
  const hasComponent = typeof (React as { Component?: unknown }).Component === "function";

  if (hasUseId) {
    const ModernBase = React.forwardRef<SVGSVGElement, InvarIconBaseInternalProps>(
      function InvarIconBase(props, ref) {
        const uid = safeUseId();
        return renderSvgElement(props, ref, uid);
      },
    );
    ModernBase.displayName = "InvarIconBase";
    return ModernBase;
  }

  if (hasComponent) {
    type LegacyProps = InvarIconBaseInternalProps & {
      innerRef: React.ForwardedRef<SVGSVGElement>;
    };
    class LegacyMaskBase extends React.Component<LegacyProps, { uid: string | null }> {
      constructor(props: LegacyProps) {
        super(props);
        this.state = { uid: null };
      }
      componentDidMount(): void {
        this.setState({ uid: `legacy-${nextGlobalSeq()}` });
      }
      render(): ReactElement {
        const { innerRef, ...rest } = this.props;
        return renderSvgElement(rest, innerRef, this.state.uid);
      }
    }
    const LegacyBase = React.forwardRef<SVGSVGElement, InvarIconBaseInternalProps>(
      function InvarIconBase(props, ref) {
        return React.createElement(LegacyMaskBase, { ...props, innerRef: ref });
      },
    );
    LegacyBase.displayName = "InvarIconBase";
    return LegacyBase;
  }

  const RscBase = React.forwardRef<SVGSVGElement, InvarIconBaseInternalProps>(
    function InvarIconBase(props, ref) {
      const uid = `rsc-${nextGlobalSeq()}`;
      return renderSvgElement(props, ref, uid);
    },
  );
  RscBase.displayName = "InvarIconBase";
  return RscBase;
}

export const InvarIconBase: BaseComponentType = createInvarIconBase();

export function createStaticIcon(
  displayName: string,
  iconName: string,
  defaultLabel: string,
  maskId: string,
  strokeWidth: number,
  paths: readonly StaticPathTuple[],
): StaticIconComponent {
  let maskedElements: ReactElement[] | undefined;
  let rawElements: ReactElement[] | undefined;
  const Inner = React.forwardRef<SVGSVGElement, InvarIconBaseProps>(function StaticIcon(props, ref) {
    const {
      maskId: callerMaskId,
      defaultLabel: _ignoredLabel,
      viewBoxSize: _ignoredVb,
      ...safeProps
    } = props as InvarIconBaseInternalProps;
    const isRaw = safeProps.mode === "raw";
    let elements: ReactElement[];
    if (isRaw) {
      if (rawElements === undefined) rawElements = buildPathElements(paths, strokeWidth, "currentColor");
      elements = rawElements;
    } else {
      if (maskedElements === undefined) maskedElements = buildPathElements(paths, strokeWidth, "#fff");
      elements = maskedElements;
    }
    const resolvedMaskId = typeof callerMaskId === "string" && callerMaskId.trim().length > 0 ? callerMaskId : maskId;
    return React.createElement(
      InvarIconBase,
      {
        ...safeProps,
        maskId: resolvedMaskId,
        defaultLabel,
        viewBoxSize: 24,
        ref,
      },
      elements,
    );
  });
  Inner.displayName = displayName;
  const Memo = React.memo(Inner) as StaticIconComponent;
  Memo.displayName = displayName;
  Memo.iconName = iconName;
  return Memo;
}
