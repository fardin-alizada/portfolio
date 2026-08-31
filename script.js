/* =========================================
   FARDIN ALIZADA PORTFOLIO
   MOBILE MENU JAVASCRIPT
========================================= */


// Get the menu button
const menuButton = document.getElementById("menuButton");


// Get the navigation
const navLinks = document.getElementById("navLinks");


// Get the hamburger icon
const menuIcon = menuButton.querySelector("i");



/* =========================================
   OPEN / CLOSE MOBILE MENU
========================================= */

menuButton.addEventListener("click", function () {


    // Add or remove "active"
    navLinks.classList.toggle("active");


    // Check if menu is open

    const isOpen =
        navLinks.classList.contains("active");


    // Change hamburger icon to X

    if (isOpen) {

        menuIcon.classList.remove("fa-bars");

        menuIcon.classList.add("fa-xmark");

        menuButton.setAttribute(
            "aria-label",
            "Close menu"
        );

        menuButton.setAttribute(
            "aria-expanded",
            "true"
        );

    }


    // Change X back to hamburger

    else {

        menuIcon.classList.remove("fa-xmark");

        menuIcon.classList.add("fa-bars");

        menuButton.setAttribute(
            "aria-label",
            "Open menu"
        );

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});



/* =========================================
   CLOSE MENU WHEN LINK IS CLICKED
========================================= */

const links =
    navLinks.querySelectorAll("a");


links.forEach(function(link) {


    link.addEventListener("click", function() {


        // Close menu

        navLinks.classList.remove("active");


        // Change X back to hamburger

        menuIcon.classList.remove("fa-xmark");

        menuIcon.classList.add("fa-bars");


        // Accessibility

        menuButton.setAttribute(
            "aria-label",
            "Open menu"
        );

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});



/* =========================================
   CLOSE MENU WHEN CLICKING OUTSIDE
========================================= */

document.addEventListener("click", function(event) {


    const clickedInsideMenu =
        navLinks.contains(event.target);


    const clickedButton =
        menuButton.contains(event.target);


    if (
        !clickedInsideMenu &&
        !clickedButton
    ) {

        navLinks.classList.remove("active");


        menuIcon.classList.remove("fa-xmark");

        menuIcon.classList.add("fa-bars");


        menuButton.setAttribute(
            "aria-label",
            "Open menu"
        );

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});