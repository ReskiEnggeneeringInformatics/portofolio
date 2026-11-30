
/* ==========================================================
   REXTECH - MAIN JAVASCRIPT
   Fungsi:
   1. Header scroll effect
   2. Mobile navigation
   3. Active navigation link
   4. Back to top button
   5. Dynamic footer year
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    // ======================================================
    // ELEMENT REFERENCES
    // ======================================================

    const header = document.getElementById("header");
    const mobileMenuToggle = document.getElementById("mobileMenuToggle");
    const mainNavigation = document.getElementById("mainNavigation");
    const backToTop = document.getElementById("backToTop");
    const currentYear = document.getElementById("currentYear");

    const navigationLinks = document.querySelectorAll(
        ".main-navigation a[href^='#']"
    );

    const pageSections = document.querySelectorAll("section[id]");


    // ======================================================
    // 1. HEADER SCROLL EFFECT
    // ======================================================

    function handleHeaderScroll() {
        if (!header) return;

        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", handleHeaderScroll, {
        passive: true
    });

    handleHeaderScroll();


    // ======================================================
    // 2. MOBILE NAVIGATION
    // ======================================================

    function closeMobileMenu() {
        if (!mobileMenuToggle || !mainNavigation) return;

        mobileMenuToggle.classList.remove("active");
        mainNavigation.classList.remove("active");

        mobileMenuToggle.setAttribute("aria-expanded", "false");
    }

    if (mobileMenuToggle && mainNavigation) {
        mobileMenuToggle.addEventListener("click", function () {
            const isOpen = mainNavigation.classList.toggle("active");

            mobileMenuToggle.classList.toggle("active", isOpen);

            mobileMenuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        // Tutup menu setelah salah satu link diklik
        navigationLinks.forEach(function (link) {
            link.addEventListener("click", closeMobileMenu);
        });

        // Tutup menu ketika klik di luar navigasi
        document.addEventListener("click", function (event) {
            const clickedInsideNavigation =
                mainNavigation.contains(event.target);

            const clickedToggle =
                mobileMenuToggle.contains(event.target);

            if (!clickedInsideNavigation && !clickedToggle) {
                closeMobileMenu();
            }
        });

        // Tutup menu menggunakan tombol Escape
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMobileMenu();
            }
        });
    }


    // ======================================================
    // 3. ACTIVE NAVIGATION LINK
    // ======================================================

    function setActiveNavigation(sectionId) {
        navigationLinks.forEach(function (link) {
            const targetId = link.getAttribute("href");

            link.classList.toggle(
                "active",
                targetId === "#" + sectionId
            );
        });
    }

    if ("IntersectionObserver" in window && pageSections.length > 0) {
        const sectionObserver = new IntersectionObserver(
            function (entries) {
                const visibleSections = entries
                    .filter(function (entry) {
                        return entry.isIntersecting;
                    })
                    .sort(function (a, b) {
                        return b.intersectionRatio - a.intersectionRatio;
                    });

                if (visibleSections.length > 0) {
                    setActiveNavigation(visibleSections[0].target.id);
                }
            },
            {
                root: null,
                rootMargin: "-25% 0px -55% 0px",
                threshold: [0, 0.1, 0.25, 0.5, 0.75]
            }
        );

        pageSections.forEach(function (section) {
            sectionObserver.observe(section);
        });
    }


    // ======================================================
    // 4. BACK TO TOP BUTTON
    // ======================================================

    function handleBackToTop() {
        if (!backToTop) return;

        if (window.scrollY > 500) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    }

    window.addEventListener("scroll", handleBackToTop, {
        passive: true
    });

    handleBackToTop();

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // ======================================================
    // 5. DYNAMIC FOOTER YEAR
    // ======================================================

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // ======================================================
    // 6. SMOOTH SCROLL FOR INTERNAL LINKS
    // ======================================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (!targetElement) return;

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            // Memperbarui URL tanpa memuat ulang halaman
            history.replaceState(null, "", targetId);
        });
    });


    // ======================================================
    // INITIALIZATION COMPLETE
    // ======================================================

    console.log("REXTECH main.js berhasil dijalankan.");
});
