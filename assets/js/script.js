'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// testimonials navigation variables
const testimonialsWrapper = document.querySelector("[data-testimonials-wrapper]");
const testimonialsList = document.querySelector("[data-testimonials-list]");
const testimonialsPrevBtn = document.querySelector("[data-testimonials-prev]");
const testimonialsNextBtn = document.querySelector("[data-testimonials-next]");

// function to update arrow button states
const updateTestimonialsArrows = function () {
  if (!testimonialsList) return;
  
  const scrollLeft = testimonialsList.scrollLeft;
  const scrollWidth = testimonialsList.scrollWidth;
  const clientWidth = testimonialsList.clientWidth;
  
  // disable prev button if at start
  if (scrollLeft <= 0) {
    testimonialsPrevBtn.disabled = true;
    testimonialsPrevBtn.classList.add("disabled");
  } else {
    testimonialsPrevBtn.disabled = false;
    testimonialsPrevBtn.classList.remove("disabled");
  }
  
  // disable next button if at end
  if (scrollLeft >= scrollWidth - clientWidth - 10) {
    testimonialsNextBtn.disabled = true;
    testimonialsNextBtn.classList.add("disabled");
  } else {
    testimonialsNextBtn.disabled = false;
    testimonialsNextBtn.classList.remove("disabled");
  }
};

// add testimonials navigation click events
if (testimonialsPrevBtn) {
  testimonialsPrevBtn.addEventListener("click", function () {
    const itemWidth = testimonialsList.querySelector(".testimonials-item").offsetWidth;
    testimonialsList.scrollBy({
      left: -itemWidth - 15,
      behavior: "smooth"
    });
  });
}

if (testimonialsNextBtn) {
  testimonialsNextBtn.addEventListener("click", function () {
    const itemWidth = testimonialsList.querySelector(".testimonials-item").offsetWidth;
    testimonialsList.scrollBy({
      left: itemWidth + 15,
      behavior: "smooth"
    });
  });
}

// update arrow states on scroll
if (testimonialsList) {
  testimonialsList.addEventListener("scroll", updateTestimonialsArrows);
  // initial state check
  updateTestimonialsArrows();
  // re-check on window resize
  window.addEventListener("resize", updateTestimonialsArrows);
}

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

    testimonialsModalFunc();

  });

}

// add click event to modal close button
modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);



// clients navigation variables
const clientsWrapper = document.querySelector("[data-clients-wrapper]");
const clientsList = document.querySelector("[data-clients-list]");
const clientsPrevBtn = document.querySelector("[data-clients-prev]");
const clientsNextBtn = document.querySelector("[data-clients-next]");

// function to update clients arrow button states
const updateClientsArrows = function () {
  if (!clientsList) return;
  
  const scrollLeft = clientsList.scrollLeft;
  const scrollWidth = clientsList.scrollWidth;
  const clientWidth = clientsList.clientWidth;
  
  // disable prev button if at start
  if (scrollLeft <= 0) {
    clientsPrevBtn.disabled = true;
    clientsPrevBtn.classList.add("disabled");
  } else {
    clientsPrevBtn.disabled = false;
    clientsPrevBtn.classList.remove("disabled");
  }
  
  // disable next button if at end
  if (scrollLeft >= scrollWidth - clientWidth - 10) {
    clientsNextBtn.disabled = true;
    clientsNextBtn.classList.add("disabled");
  } else {
    clientsNextBtn.disabled = false;
    clientsNextBtn.classList.remove("disabled");
  }
};

// add clients navigation click events
if (clientsPrevBtn) {
  clientsPrevBtn.addEventListener("click", function () {
    const itemWidth = clientsList.querySelector(".clients-item").offsetWidth;
    clientsList.scrollBy({
      left: -itemWidth - 15,
      behavior: "smooth"
    });
  });
}

if (clientsNextBtn) {
  clientsNextBtn.addEventListener("click", function () {
    const itemWidth = clientsList.querySelector(".clients-item").offsetWidth;
    clientsList.scrollBy({
      left: itemWidth + 15,
      behavior: "smooth"
    });
  });
}

// update clients arrow states on scroll
if (clientsList) {
  clientsList.addEventListener("scroll", updateClientsArrows);
  // initial state check
  updateClientsArrows();
  // re-check on window resize
  window.addEventListener("resize", updateClientsArrows);
}



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");
const formStatus = document.querySelector("[data-form-status]");

// contact modal elements
const contactModalContainer = document.querySelector('[data-contact-modal]');
const contactModalCloseBtns = document.querySelectorAll('[data-contact-modal-close]');
const contactOverlay = document.querySelector('[data-contact-overlay]');

const showContactModal = () => {
  if (!contactModalContainer) return;
  contactModalContainer.classList.add('active');
};

const hideContactModal = () => {
  if (!contactModalContainer) return;
  contactModalContainer.classList.remove('active');
};

// close handlers
contactModalCloseBtns.forEach(btn => btn.addEventListener('click', hideContactModal));
if (contactOverlay) contactOverlay.addEventListener('click', hideContactModal);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideContactModal(); });

// Helper to show status messages
const showFormStatus = (message, isError = false) => {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.style.color = isError ? 'var(--bittersweet-shimmer)' : 'var(--orange-yellow-crayola)';
  formStatus.classList.add('active');
  setTimeout(() => formStatus.classList.remove('active'), 6000);
};

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}

// Submit handler for Formspree
if (form) {
  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    // keep existing validation
    if (!form.checkValidity()) return;

    // determine endpoint: prefer data attribute, fallback to form.action
    const endpoint = form.dataset.formspreeEndpoint && form.dataset.formspreeEndpoint !== '#' ? form.dataset.formspreeEndpoint : (form.action && form.action !== '#') ? form.action : null;

    if (!endpoint) {
      showFormStatus('Formspree endpoint not configured. Paste your form endpoint into the form action or data-formspree-endpoint.', true);
      return;
    }

    // collect form data
    const formData = new FormData(form);

    try {
      formBtn.setAttribute('disabled', '');
      showFormStatus('Sending message...');

      const res = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (res.ok) {
        showFormStatus('Message sent — thank you!');
        form.reset();
        formBtn.setAttribute('disabled', '');
        // show modal confirmation
        showContactModal();
      } else {
        const data = await res.json();
        showFormStatus(data.error || 'Failed to send message. Try again later.', true);
      }

    } catch (err) {
      showFormStatus('Network error. Please try again later.', true);
    } finally {
      // re-evaluate form validity to set button state
      if (form.checkValidity()) formBtn.removeAttribute('disabled');
    }

  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}