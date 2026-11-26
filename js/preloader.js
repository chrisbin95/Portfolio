function fadeOutEffect() {
  var loaderEl = document.getElementById("loader-wrapper");
  if (!loaderEl) return;
  var fadeInterval = setInterval(function () {
    if (!loaderEl.style.opacity) {
      loaderEl.style.opacity = 1;
    }
    if (loaderEl.style.opacity > 0) {
      loaderEl.style.opacity -= 0.1;
    } else {
      clearInterval(fadeInterval);
    }
  }, 100);
}

var loader = document.getElementById("loader-wrapper");
window.addEventListener("load", function () {
  console.log("💻 <Hosted by Github/>");
  fadeOutEffect();
  window.setTimeout(() => {
    if (loader) {
      loader.style.display = "none";
    }
  }, 3000);
});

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
console.log(
  "%c     ",
  'font-size: 4em; background:url("https://raw.githubusercontent.com/chrisbin95/Portfolio/Code_Space/portfolio-preview.png") no-repeat center center; background-size: 100%; font-weight: bold; color: white; text-shadow: 0 0 1em black, 0 0 1em black, 0 0 1em black, 0 0 1em black, 0 0 1em black; padding: 10% 4% 35%; border: .1em solid #fff; border-radius: 0.2em; margin-left: 10%; '
);
