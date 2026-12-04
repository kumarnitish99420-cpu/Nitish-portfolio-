
/* =====================================
   NITISH KUMAR PORTFOLIO WEBSITE
   JAVASCRIPT
===================================== */

// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach((link) => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

  });

});


// AUTOMATIC CURRENT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// PROFILE PHOTO

const portrait = document.getElementById("portrait");

const profileImage = new Image();

profileImage.src = "assets/profile.jpg";

profileImage.alt = "Portrait of Nitish Kumar";

profileImage.onload = () => {

  portrait
    .querySelectorAll(".portrait-initials, p, small")
    .forEach((element) => {

      element.remove();

    });

  portrait.appendChild(profileImage);

};
