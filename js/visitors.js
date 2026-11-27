window.addEventListener("load", function () {
  const t = performance.timing;
  console.log("\n> Portfolio is successfully loaded in", Math.round(t.loadEventEnd - t.responseEnd) / 1e11, "sec.");
});

const typedTextSpan = document.querySelector(".typed-text");
const cursorSpan = document.querySelector(".cursor");
const textArray = [
  "I'm Chrisbin Thomas",
  "I'm a Software Engineer",
  "I'm a Cybersecurity Postgraduate",
  "I've worked in Sales and Business Development",
  "I have experience in Operations Supervision",
  "I'm passionate about Technology and Innovation"
];
const typingDelay = 200;
const erasingDelay = 100;
const newTextDelay = 1700; // Delay between current and next text

/**
 * Shared typewriter engine supporting looping hero phrases and sequential paragraphs.
 */
function startTypewriter({
  items,
  typingDelay: charDelay,
  erasingDelay: eraseDelay = 100,
  newTextDelay: pauseDelay = 1700,
  fastScrollDelay = 2000,
  loop = true,
  initialDelay = 0,
  onComplete = null,
}) {
  if (!items || !items.length) return { fastComplete: () => { } };

  let itemIndex = 0;
  let charIndex = 0;
  let activeCursor = null;
  let timerId = null;
  let fastMode = false;
  let finished = false;

  function schedule(fn, delay) {
    if (timerId !== null) {
      clearTimeout(timerId);
    }
    timerId = setTimeout(fn, delay);
  }

  function setActiveCursor(cursor) {
    if (activeCursor && activeCursor !== cursor) {
      activeCursor.classList.remove("typing");
      if (!loop) activeCursor.style.display = "none";
    }
    activeCursor = cursor;
    if (activeCursor) {
      activeCursor.style.display = "inline-block";
    }
  }

  function finish() {
    finished = true;
    timerId = null;
    if (activeCursor) {
      activeCursor.classList.remove("typing");
      if (!loop) {
        activeCursor.style.display = "none";
      }
    }
    if (typeof onComplete === "function") {
      onComplete();
    }
  }

  function type() {
    if (finished || fastMode) return;
    const current = items[itemIndex];
    if (!current || !current.textSpan || !current.cursorSpan) return;
    setActiveCursor(current.cursorSpan);

    if (charIndex < current.text.length) {
      if (!current.cursorSpan.classList.contains("typing")) {
        current.cursorSpan.classList.add("typing");
      }
      current.textSpan.textContent += current.text.charAt(charIndex);
      charIndex++;
      schedule(type, charDelay);
    } else {
      current.cursorSpan.classList.remove("typing");
      if (loop) {
        schedule(erase, pauseDelay);
      } else if (itemIndex + 1 < items.length) {
        itemIndex++;
        charIndex = 0;
        schedule(type, pauseDelay);
      } else {
        finish();
      }
    }
  }

  function erase() {
    if (finished || fastMode) return;
    const current = items[itemIndex];
    if (!current || !current.textSpan || !current.cursorSpan) return;
    if (charIndex > 0) {
      if (!current.cursorSpan.classList.contains("typing")) {
        current.cursorSpan.classList.add("typing");
      }
      current.textSpan.textContent = current.text.substring(0, charIndex - 1);
      charIndex--;
      schedule(erase, eraseDelay);
    } else {
      current.cursorSpan.classList.remove("typing");
      itemIndex = (itemIndex + 1) % items.length;
      schedule(type, charDelay + 1100);
    }
  }

  function revealItemFast(index) {
    if (finished) return;
    const item = items[index];
    if (!item || !item.textSpan || !item.cursorSpan) return;
    item.textSpan.textContent = item.text;
    item.cursorSpan.classList.remove("typing");
    setActiveCursor(item.cursorSpan);
    itemIndex = index;
    charIndex = item.text.length;

    if (itemIndex + 1 < items.length) {
      schedule(() => revealItemFast(itemIndex + 1), fastScrollDelay);
    } else {
      finish();
    }
  }

  function fastComplete() {
    if (loop || finished || fastMode) return;
    fastMode = true;
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
    revealItemFast(itemIndex);
  }

  schedule(type, initialDelay);
  return { fastComplete };
}

document.addEventListener("DOMContentLoaded", function () {
  if (textArray.length && typedTextSpan && cursorSpan) {
    startTypewriter({
      items: textArray.map((text) => ({
        text,
        textSpan: typedTextSpan,
        cursorSpan,
      })),
      typingDelay,
      erasingDelay,
      newTextDelay,
      loop: true,
      initialDelay: newTextDelay + 250,
    });
  }

  function initSequentialSection(containerId, selector, options) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const elements = Array.from(container.querySelectorAll(selector));
    const items = elements
      .map((el) => {
        const text = el.textContent.replace(/\s+/g, " ").trim();
        if (!text) return null;
        el.textContent = "";
        const textSpan = document.createElement("span");
        textSpan.className = "typed-text";
        const elCursor = document.createElement("span");
        elCursor.className = "cursor";
        elCursor.setAttribute("aria-hidden", "true");
        elCursor.style.display = "none";
        elCursor.innerHTML = "&nbsp;";
        el.appendChild(textSpan);
        el.appendChild(elCursor);
        return { text, textSpan, cursorSpan: elCursor };
      })
      .filter(Boolean);

    if (!items.length) return;

    let started = false;
    let controller = null;
    let observer = null;

    const cleanup = () => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      window.removeEventListener("scroll", onScroll);
    };

    const trigger = (fast = false) => {
      if (!started) {
        started = true;
        controller = startTypewriter({
          items,
          typingDelay: options.typingDelay,
          newTextDelay: options.newTextDelay,
          fastScrollDelay: 0,
          loop: false,
          initialDelay: options.initialDelay,
          onComplete: cleanup,
        });
      }
      if (fast && controller) {
        controller.fastComplete();
      }
    };

    const isScrolledPast = () => {
      let docTop = 0;
      let cur = container;
      while (cur) {
        docTop += cur.offsetTop;
        cur = cur.offsetParent;
      }
      return window.scrollY > docTop + container.offsetHeight + 40;
    };

    const onScroll = () => {
      // Only fast-complete once the viewport has genuinely scrolled past the block's layout bottom
      if (isScrolledPast()) {
        trigger(true);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              trigger(false);
            } else if (started && isScrolledPast()) {
              trigger(true);
            }
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(container);
    } else {
      trigger(false);
    }
  }

  initSequentialSection("professional-overview", "p", {
    typingDelay: 22,
    newTextDelay: 220,
    initialDelay: 150,
  });

  initSequentialSection("technical-expertise", "p, li", {
    typingDelay: 10,
    newTextDelay: 100,
    initialDelay: 100,
  });

  initSequentialSection("emerging-technologies", "li", {
    typingDelay: 10,
    newTextDelay: 100,
    initialDelay: 100,
  });

  initSequentialSection("banking-operations", "li", {
    typingDelay: 10,
    newTextDelay: 100,
    initialDelay: 100,
  });

  initSequentialSection("languages-spoken", "p", {
    typingDelay: 10,
    newTextDelay: 100,
    initialDelay: 100,
  });
});
