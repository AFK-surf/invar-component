import { defineComponent, h, type DefineComponent, type SVGAttributes } from "vue";
import { num } from "./path.js";
import { validSize, renderIconData, type IconData, type IconOptions } from "./svg.js";

export type VueIconProps = Omit<SVGAttributes, "fill" | "stroke" | "color"> &
  IconOptions & { title?: string };
export type VueIconComponent = DefineComponent<VueIconProps> & {
  readonly iconName: string;
  readonly displayName: string;
};

export function createVueIcon(icon: IconData): VueIconComponent {
  const component = defineComponent({
    name:
      "Invar" +
      icon.name
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(""),
    inheritAttrs: false,
    props: ["size", "corner", "stroke", "fill", "stance", "manner", "color", "title"],
    setup(props, { attrs, slots }) {
      return () => {
        const size = validSize(props.size) ? props.size : 24;
        const side = num(size);
        const color = typeof props.color === "string" ? props.color : "currentColor";
        const title = typeof props.title === "string" ? props.title : "";
        const labelled = title || attrs["aria-label"] || attrs["aria-labelledby"];
        const { strokeWidth, paths } = renderIconData(icon, { ...props, size });
        return h(
          "svg",
          {
            xmlns: "http://www.w3.org/2000/svg",
            width: side,
            height: side,
            viewBox: "0 0 " + side + " " + side,
            fill: "none",
            stroke: color,
            "stroke-width": strokeWidth,
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            role: labelled ? "img" : undefined,
            "aria-hidden": labelled ? undefined : "true",
            ...attrs,
          },
          [
            ...(title ? [h("title", null, title)] : []),
            ...paths.map(({ d, solid, evenOdd, opacity }) =>
              h("path", {
                d,
                opacity,
                fill: solid ? color : undefined,
                stroke: solid ? "none" : undefined,
                "fill-rule": solid && evenOdd ? "evenodd" : undefined,
              }),
            ),
            ...(slots.default?.() ?? []),
          ],
        );
      };
    },
  });
  return Object.assign(component, { displayName: icon.name, iconName: icon.name }) as VueIconComponent;
}
