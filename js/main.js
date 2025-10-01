// ✅ main.js
// Load navbar
// fetch('components/navbar.html')
//   .then(res => res.text())
//   .then(data => {
//     document.getElementById('navbar').innerHTML = data;

//     // ✅ Activate the current link (optional)
//     document.querySelectorAll('#navbar a').forEach(link => {
//       link.addEventListener('click', () => {
//         document.querySelectorAll('#navbar a').forEach(a => a.classList.remove('active'));
//         link.classList.add('active');
//       });
//     });
    
//     // // ✅ Hamburger toggle inside fetch
//     // const toggle = document.getElementById('menu-toggle');
//     // const navLinks = document.getElementById('nav-links');
//     // if (toggle && navLinks) {
//     //   toggle.addEventListener('click', () => {
//     //     navLinks.classList.toggle('show');
//     //   });
//     // }


      // // ⬇️ This must be inside the fetch callback
      // const hamburger = document.querySelector('.hamburger');
      // const navLinks = document.querySelector('.nav-links');
      // if (hamburger && navLinks) {
      //   console.log(navLinks.classList.toggle('show'))
      //   hamburger.addEventListener('click', () => {
      //     navLinks.classList.toggle('show'); // toggle class
      //   });}
      // else {
      //     console.warn('Hamburger or navLinks not found.');
      //   }
//   });
// Load footer and attach contact form handler
// ✅ Load footer and attach Contact form logic
// Load footer and attach Contact form logic
fetch('components/footer.html')
  .then(res => res.text())
  .then(html => {
    document.getElementById('footer').innerHTML = html;

    // ✅ Initialize EmailJS
    if (typeof emailjs !== "undefined") {
      emailjs.init({
        publicKey: "mH_hJV0WnVlMfNDE6"
      });
    }

    // ✅ Attach listener to Contact form
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        // Use sendForm (pass the form element directly)
        emailjs.sendForm("service_allglob", "template_0d08j6q", contactForm)
          .then(function () {
            document.getElementById("contact-success").style.display = "block";
            contactForm.reset();
          }, function (error) {
            alert("Failed to send message: " + JSON.stringify(error));
          });
      });
    } else {
      console.warn("Contact form not found in footer!");
    }
  });

document.addEventListener("DOMContentLoaded", function () {
  // Fetch NAVBAR first, then highlight
  fetch(`components/navbar.html`)
    .then(res => res.text())
    .then(html => {
      document.getElementById('navbar').innerHTML = html;

      // ✅ Highlight active link (handles hash too)
      const current = window.location.pathname + window.location.hash;
      document.querySelectorAll('#navbar a').forEach(link => {
        const href = link.getAttribute('href');
        if ((href !== '#' && current.includes(href)) || 
            (href.startsWith('#') && window.location.hash === href)) {
          link.classList.add('active');
        }
      });

      // ✅ Also update on click
      document.querySelectorAll('#navbar a').forEach(link => {
        link.addEventListener('click', () => {
          document.querySelectorAll('#navbar a').forEach(a => a.classList.remove('active'));
          link.classList.add('active');
        });
      });

      // ⬇️ This must be inside the fetch callback
      const hamburger = document.querySelector('.hamburger');
      const navLinks = document.querySelector('.nav-links');
      if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
          navLinks.classList.toggle('show'); // toggle class
        });}
      else {
          console.warn('Hamburger or navLinks not found.');
        }
    });

  // ✅ Fetch other shared parts
  ["header"].forEach(id => {
    fetch(`components/${id}.html`)
      .then(res => res.text())
      .then(html => {
        document.getElementById(id).innerHTML = html;
      });
  });
});

