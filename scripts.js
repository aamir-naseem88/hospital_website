

// Header

window.addEventListener('scroll', function(){

  const mainHeader = document.querySelector('.main-header');

  if(window.scrollY > 40){
    mainHeader.classList.add('fixed-header');
  }else{

    mainHeader.classList.remove('fixed-header');

  }
});

const hamburger = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-list');

hamburger.addEventListener('click', function(){

  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Counter

document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('.counter');
  const speed = 900;
  
  function animateCounters() {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;
      const increment = target / speed;
      
      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(animateCounters, 1);
      } else {
        counter.innerText = target.toLocaleString();
        counter.classList.add('completed');
      }
    });
  }
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  const statsSection = document.querySelector('.states-container');
  if (statsSection) {
    observer.observe(statsSection);
  }
});

// Testimonials Section

const testimonialSlides = document.querySelectorAll(".testimonial");
const dotsContainer = document.querySelector('.slider-dots');
let currentTestimonial = 0;
let testimonialInterval;
let isPlaying = true;

// Create dots
testimonialSlides.forEach((_, index) => {
  const dot = document.createElement('span');
  dot.classList.add('dot');
  dot.addEventListener('click', () => goToTestimonial(index));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function updateDots() {
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentTestimonial);
  });
}

function goToTestimonial(index) {
  testimonialSlides[currentTestimonial].classList.remove('active');
  currentTestimonial = index;
  testimonialSlides[currentTestimonial].classList.add('active');
  updateDots();
  resetInterval();
}

function nextTestimonial() {
  testimonialSlides[currentTestimonial].classList.remove('active');
  currentTestimonial = (currentTestimonial + 1) % testimonialSlides.length;
  testimonialSlides[currentTestimonial].classList.add('active');
  updateDots();
}

function prevTestimonial() {
  testimonialSlides[currentTestimonial].classList.remove('active');
  currentTestimonial = (currentTestimonial - 1 + testimonialSlides.length) % testimonialSlides.length;
  testimonialSlides[currentTestimonial].classList.add('active');
  updateDots();
}

function startSlider() {
  testimonialInterval = setInterval(nextTestimonial, 2500);
  isPlaying = true;
}

function resetInterval() {
  clearInterval(testimonialInterval);
  startSlider();
}

// Pause on hover
const slider = document.querySelector('.testimonials-slider');
slider.addEventListener('mouseenter', () => clearInterval(testimonialInterval));
slider.addEventListener('mouseleave', startSlider);

// Initialize
testimonialSlides[0].classList.add('active');
dots[0].classList.add('active');
startSlider();


// form js
document.addEventListener('DOMContentLoaded', function() {
  const getAppointment = document.querySelector('#get-Appointment');
  const popup = document.getElementById('formPopup');
  const popupContent = document.querySelector('.popup-content');
  let formLoaded = false; // Track if form has been loaded

  getAppointment.addEventListener('click', function() {
    if (!formLoaded) {
      fetch('contact.html')
        .then(response => response.text())
        .then(html => {
          const temp = document.createElement('div');
          temp.innerHTML = html;
          const formContent = temp.querySelector('.hero-form');
          
          // Clear previous content (except close button)
          while (popupContent.children.length > 1) {
            popupContent.removeChild(popupContent.lastChild);
          }
          
          popupContent.appendChild(formContent);
          formLoaded = true;
          popup.style.display = 'flex';
          document.body.style.overflow = 'hidden';
        });
    } else {
      popup.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }
  });

  // Close functionality
  document.querySelector('.close-btn').addEventListener('click', function() {
    popup.style.display = 'none';
    document.body.style.overflow = 'auto';
  });

  popup.addEventListener('click', function(e) {
    if (e.target === this) {
      this.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
  });
});