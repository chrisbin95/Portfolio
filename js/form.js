function init() {
  window.onbeforeunload = function () {
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.reset();
    }
  };
}

init();
