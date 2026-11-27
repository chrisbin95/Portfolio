var loader = document.getElementById("loader-wrapper");
var loaderDismissed = false;

function fadeOutEffect() {
  var loaderEl = document.getElementById("loader-wrapper");
  if (!loaderEl || loaderDismissed) return;
  loaderDismissed = true;
  loaderEl.style.opacity = "0";
  loaderEl.style.pointerEvents = "none";
  window.setTimeout(function () {
    loaderEl.style.display = "none";
  }, 300);
}

if (document.readyState === "complete") {
  console.log("💻 <Hosted by Github/>");
  fadeOutEffect();
} else {
  window.addEventListener("load", function () {
    console.log("💻 <Hosted by Github/>");
    fadeOutEffect();
  });
  // Safety fallback so a stalled external resource never leaves the loader stuck
  window.setTimeout(fadeOutEffect, 4000);
}

let msg = "%c Hi there 👋! Welcome to my Portfolio Console CODE:200";
let styles = [
  "font-size: 12px",
  "font-family: monospace",
  "background: white",
  "text-align: center",
  "display: inline-block",
  "color: red",
  "padding: 10px 20px",
  "border: 1px dashed;"
].join(";");
console.log(msg, styles);
