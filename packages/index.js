import * as base from "./base/index.js";
import * as stats from "./stats/index.js";
import * as htmltools from "./htmltools/index.js";
import * as shiny from "./shiny/index.js";
import * as shinyWidgets from "./shinyWidgets/index.js";
import * as ggplot2 from "./ggplot2/index.js";
import { attach, registerPackage } from "./base/internal.js";

// base e stats já vêm carregados, como no R. Os outros entram com library("nome").
attach("base", base);
attach("stats", stats);

registerPackage("htmltools", htmltools);
registerPackage("shiny", shiny);
registerPackage("shinyWidgets", shinyWidgets);
registerPackage("ggplot2", ggplot2);
