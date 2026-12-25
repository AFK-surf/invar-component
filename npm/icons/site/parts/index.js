// The parts of the page, in the order they stand in. Each draws itself: `html(see, facts)` at build, `start(page, el)` as it comes near.
import * as app from "./app.js";
import * as ask from "./ask.js";
import * as eg from "./eg.js";
import * as film from "./film.js";
import * as hero from "./hero.js";
import * as make from "./make.js";
import * as over from "./over.js";
import * as say from "./say.js";
import * as sheet from "./sheet.js";
import * as stage from "./stage.js";
import * as use from "./use.js";

export const parts = { hero, sheet, say, make, eg, over, app, stage, film, use, ask };
