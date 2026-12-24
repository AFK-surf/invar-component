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
