// GSAP and its ScrollTrigger, a file of their own: asked for as a part that follows the scroll comes near.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
(self.sent ??= {}).gsap = { gsap, ScrollTrigger };
