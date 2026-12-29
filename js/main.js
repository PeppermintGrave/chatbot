import { startOrb } from "./orb.js";
import { talk } from "./chat.js";

const orb = document.getElementById("orb");
startOrb(orb);
orb.addEventListener("click", talk);
orb.addEventListener("keydown", e => {
  if (e.key === " " || e.key === "Enter") { e.preventDefault(); talk(); }
});
