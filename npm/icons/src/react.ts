import { num } from "./path.js";
import { createElement as h, forwardRef, type SVGProps } from "react";
import { validSize, renderIconData, type IconOptions, type IconData } from "./svg.js";
export type IconProps = Omit<SVGProps<SVGSVGElement>, "fill" | "stroke"> & IconOptions & { title?: string };
export function createIcon(icon: IconData) {
  const component = forwardRef<SVGSVGElement, IconProps>(function InvarIcon(
    { size = 24, corner, stroke, fill, stance, manner, color = "currentColor", title, children, ...props },
    ref,
  ) {
    const safeSize = validSize(size) ? size : 24;
    const side = num(safeSize);
    if (typeof color !== "string") color = "currentColor";
    const { strokeWidth, paths } = renderIconData(icon, {
      size: safeSize,
      corner,
      stroke,
      fill,
      stance,
      manner,
    });
    const labelled = title || props["aria-label"] || props["aria-labelledby"];
    return h(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        width: side,
        height: side,
        viewBox: "0 0 " + side + " " + side,
        fill: "none",
        stroke: color,
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        role: labelled ? "img" : undefined,
        "aria-hidden": labelled ? undefined : true,
        ...props,
        ref,
      },
      title ? h("title", null, title) : null,
      paths.map(({ d, solid, evenOdd, opacity }, key) =>
        h("path", {
          key,
          d,
          opacity,
          fill: solid ? color : undefined,
          stroke: solid ? "none" : undefined,
          fillRule: solid && evenOdd ? "evenodd" : undefined,
        }),
      ),
      children,
    );
  });
  component.displayName = icon.name;
  return Object.assign(component, { iconName: icon.name });
}
export type IconComponent = ReturnType<typeof createIcon>;
