
/* =====================================
   SMNG ACADEMY - JAVASCRIPT
   Interactive Website Features
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 1. SMOOTH SCROLLING

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId && targetId !== "#") {

                const target = document.querySelector(targetId);

                if (target) {
                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }

        });

    });


    // 2. SCROLL REVEAL ANIMATIONS

    const revealElements = document.querySelectorAll(
        ".value-card, .about-section, .founder-preview, .location-section"
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion && "IntersectionObserver" in window) {

        revealElements.forEach(element => {
            element.style.opacity = "0";
            element.style.transform = "translateY(25px)";
            element.style.transition =
                "opacity 0.8s ease, transform 0.8s ease";
        });

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.15
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });

    }


    // 3. NAVIGATION ACTIVE STATE

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(link => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        } else if (
            linkPage &&
            !linkPage.startsWith("#") &&
            linkPage.endsWith(".html")
        ) {
            link.classList.remove("active");
        }

    });


    // 4. DYNAMIC COPYRIGHT YEAR

    const copyright = document.querySelector(".copyright");

    if (copyright) {

        copyright.textContent =
            `© ${new Date().getFullYear()} SMNG Academy. All Rights Reserved.`;

    }


    // 5. NAVBAR SHADOW ON SCROLL

    const navbar = document.querySelector(".navbar");

    function updateNavbar() {

        if (!navbar) return;

        if (window.scrollY > 30) {
            navbar.style.boxShadow =
                "0 5px 25px rgba(20, 91, 57, 0.08)";
        } else {
            navbar.style.boxShadow = "none";
        }

    }

    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });

    updateNavbar();


    // 6. EXTERNAL LINKS SECURITY

    document.querySelectorAll('a[target="_blank"]').forEach(link => {

        link.setAttribute("rel", "noopener noreferrer");

    });


    // 7. CONSOLE MESSAGE

    console.log(
        "%c SMNG ACADEMY ",
        "background:#258653;color:white;padding:10px;font-size:18px;font-weight:bold;"
    );

    console.log(
        "Inspiration of Kids | Welcome to SMNG Academy!"
    );

});
