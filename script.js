let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
  menuIcon.classList.toggle('bx-x');
   navbar.classList.toggle('active');

}

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
      let top = window.scrollY;
      let offset = sec.offsetTop - 150;
      let height = sec.offsetHeight;
      let id = sec.getAttribute('id');

      if(top >= offset && top <  offset + height ){
           navLinks.forEach(links => {
            links.classList.remove('active');
            document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
           });
      };
  });

  let header = document.querySelector('header');
  
  header.classList.toggle('sticky', window.scrollY > 100);

    menuIcon.classList.remove('bx-x');
   navbar.classList.remove('active');
};


  ScrollReveal({ 
    // reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200

  });

  ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
   ScrollReveal().reveal('.home-img, .about-content,.service-box, .portfolio-box, .contact form', { origin: 'bottom' });
   ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
   ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });

   const typed = new Typed('.multiple-text', {
    strings: ['Software Engineer', 'Virtual Assistant', 'Tutor'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
   })


document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("readMoreBtn");
  const moreText = document.getElementById("more");
  const dots = document.getElementById("dots");

  // Ensure initial state = See Less (collapsed)
  moreText.style.display = "none";
  dots.style.display = "inline";
  btn.textContent = "Read More";

  btn.addEventListener("click", function (e) {
    e.preventDefault();

    if (moreText.style.display === "inline") {
      moreText.style.display = "none";
      dots.style.display = "inline";
      btn.textContent = "Read More";
    } else {
      moreText.style.display = "inline";
      dots.style.display = "none";
      btn.textContent = "See Less";
    }
  });
});

// Select all Read More buttons
const readMoreButtons = document.querySelectorAll('.read-more-btn');

readMoreButtons.forEach(button => {
  button.addEventListener('click', function(e) {
    e.preventDefault();
    
    // Find the closest service-box container for this button
    const serviceBox = button.closest('.service-box');
    
    // Find the hidden images div inside this service-box
    const imagesDiv = serviceBox.querySelector('.service-images');
    
    if (!imagesDiv) return; // skip if no images
    
    // Toggle display
    if (imagesDiv.style.display === 'none' || imagesDiv.style.display === '') {
      imagesDiv.style.display = 'flex'; // show images
      button.textContent = 'See Less';
    } else {
      imagesDiv.style.display = 'none'; // hide images
      button.textContent = 'Read More';
    }
  });
});
