import * as ReactNS from "react";
import type { ForwardRefExoticComponent, MemoExoticComponent, ReactElement, RefAttributes } from "react";
import { InvarIconBase, type InvarIconBaseInternalProps, type InvarIconBaseProps } from "./base.js";
import {
  resolveStyle,
  type IconFill,
  type IconJoin,
  type IconManner,
  type IconRadiusInput,
  type IconStance,
  type IconStrokeInput,
} from "./variants.js";

const _reactDefault = (ReactNS as unknown as { default?: typeof ReactNS }).default;
const React = (_reactDefault?.createElement ? _reactDefault : ReactNS) as typeof ReactNS;

export type RoundManner = "plain" | "playful" | "soft" | "editorial";
export type CutManner = "technical" | "athletic";

export type SquareJoinStyleProps = {
  join: "square";
  radius?: 0 | "0";
  manner?: IconManner;
};

export type CutJoinStyleProps = {
  join: "cut";
  radius?: 1 | 2 | 3 | "1" | "2" | "3";
  manner?: IconManner;
};

export type RoundJoinStyleProps = {
  join: "round";
  radius?: IconRadiusInput;
  manner?: IconManner;
};

export type DynamicJoinOnlyStyleProps = {
  join?: IconJoin;
  radius?: undefined;
  manner?: IconManner;
};

export type DefaultRoundMannerStyleProps = {
  join?: undefined;
  manner?: RoundManner;
  radius?: IconRadiusInput;
};

export type DefaultCutSafeMannerStyleProps = {
  join?: undefined;
  manner?: IconManner;
  radius?: 1 | 2 | 3 | "1" | "2" | "3";
};

export type DynamicJoinRadiusProps =
  | SquareJoinStyleProps
  | CutJoinStyleProps
  | RoundJoinStyleProps
  | DynamicJoinOnlyStyleProps
  | DefaultRoundMannerStyleProps
  | DefaultCutSafeMannerStyleProps;

export type DynamicStyleCommonProps = {
  fill?: IconFill;
  stroke?: IconStrokeInput;
  stance?: IconStance;
};

export type DynamicStyleProps = DynamicStyleCommonProps & DynamicJoinRadiusProps;

export type AllIconProps = Omit<InvarIconBaseProps, "fill" | "stroke" | "radius"> & DynamicStyleProps;

export type AllIconComponent = MemoExoticComponent<
  ForwardRefExoticComponent<AllIconProps & RefAttributes<SVGSVGElement>>
> & {
  iconName: string;
};

export interface RailDrawing {
  readonly rail: string;
  readonly solid: boolean;
}

export interface RailIconData extends RailDrawing {
  readonly name: string;
  readonly filled?: RailDrawing;
}

export interface EngineIconPath {
  readonly d: string;
  readonly solid: boolean;
  readonly evenOdd: boolean;
  readonly opacity?: string;
}

export interface EngineRenderResult {
  readonly strokeWidth: number;
  readonly paths: readonly EngineIconPath[];
}

export type RenderIconDataFn = (
  icon: RailIconData,
  options?: {
    corner?: string;
    stroke?: number;
    fill?: string;
    stance?: string;
    size?: number;
  },
) => EngineRenderResult;

const MAX_WARNED_KEYS = 64;
const warnedKeys = new Set<string>();

function safeStr(v: unknown): string {
  try {
    return typeof v === "symbol" ? String(v) : String(v);
  } catch {
    return "[object]";
  }
}

function isProduction(): boolean {
  const proc = (globalThis as { process?: { env?: { NODE_ENV?: string } } }).process;
  return proc?.env?.NODE_ENV === "production";
}

function devWarn(keyFactory: () => string, messageFactory: () => string): void {
  if (isProduction()) return;
  if (warnedKeys.size >= MAX_WARNED_KEYS) return;
  const key = keyFactory();
  if (warnedKeys.has(key)) return;
  warnedKeys.add(key);
  if (typeof console !== "undefined" && typeof console.warn === "function") {
    console.warn(messageFactory());
  }
}

function buildEnginePaths(
  paths: readonly EngineIconPath[],
  strokeWidth: number,
  ink: "#fff" | "currentColor",
): ReactElement[] {
  const out: ReactElement[] = new Array(paths.length);
  for (let i = 0; i < paths.length; i++) {
    const p = paths[i];
    if (p.solid) {
      out[i] = React.createElement("path", {
        key: i,
        d: p.d,
        fill: ink,
        fillRule: p.evenOdd ? "evenodd" : undefined,
        opacity: p.opacity,
      });
    } else {
      out[i] = React.createElement("path", {
        key: i,
        d: p.d,
        fill: "none",
        stroke: ink,
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        opacity: p.opacity,
      });
    }
  }
  return out;
}

export function renderDynamicIcon(
  icon: RailIconData,
  defaultLabel: string,
  renderIconData: RenderIconDataFn,
  props: AllIconProps,
  ref: React.ForwardedRef<SVGSVGElement>,
): ReactElement | null {
  const {
    join,
    radius,
    fill,
    stroke,
    stance,
    manner,
    size,
    maskId: callerMaskId,
    defaultLabel: _ignoredLabel,
    viewBoxSize: _ignoredVb,
    ...rest
  } = props as AllIconProps & Pick<InvarIconBaseInternalProps, "defaultLabel" | "viewBoxSize">;

  const resolved = resolveStyle({ join, radius, fill, stroke, stance, manner });
  if (!resolved) {
    devWarn(
      () =>
        `style:${safeStr(manner)}:${safeStr(join)}:${safeStr(radius)}:${safeStr(fill)}:${safeStr(stroke)}:${safeStr(stance)}`,
      () =>
        `[@invar-icons-react/all] Invalid icon style combination: join=${safeStr(join)}, radius=${safeStr(radius)}, fill=${safeStr(fill)}, stroke=${safeStr(stroke)}, stance=${safeStr(stance)}, manner=${safeStr(manner)}.`,
    );
    return null;
  }

  // Recompute optical geometry for real icon sizes 4..512px; out-of-range numeric sizes render on canonical 24x24 viewBox.
  const isOpticalSize = typeof size === "number" && Number.isFinite(size) && size >= 4 && size <= 512;
  const renderSize = isOpticalSize ? Number(size.toFixed(2)) : 24;
  const { strokeWidth, paths } = renderIconData(icon, {
    size: renderSize,
    corner: resolved.corner,
    stroke: resolved.stroke,
    fill: resolved.fill,
    stance: resolved.stance,
  });

  if (!paths.length) return null;

  const ink = rest.mode === "raw" ? "currentColor" : "#fff";
  const elements = buildEnginePaths(paths, strokeWidth, ink);
  const defaultMaskId = `iv-${resolved.slug}-${renderSize}-${icon.name}`;
  const resolvedMaskId =
    typeof callerMaskId === "string" && callerMaskId.trim().length > 0 ? callerMaskId : defaultMaskId;
  return React.createElement(
    InvarIconBase,
    {
      size,
      ...rest,
      maskId: resolvedMaskId,
      defaultLabel,
      viewBoxSize: renderSize,
      ref,
    },
    elements,
  );
}

export function createDynamicIcon(
  displayName: string,
  defaultLabel: string,
  icon: RailIconData,
  renderIconData: RenderIconDataFn,
): AllIconComponent {
  const Inner = React.forwardRef<SVGSVGElement, AllIconProps>(function DynamicIcon(props, ref) {
    return renderDynamicIcon(icon, defaultLabel, renderIconData, props, ref);
  });
  Inner.displayName = displayName;
  const Memo = React.memo(Inner) as AllIconComponent;
  Memo.displayName = displayName;
  Memo.iconName = icon.name;
  return Memo;
}
