
/* ==========================================================
   REXTECH - RADIAL SIDEBAR JAVASCRIPT
   Fungsi:
   1. Membuka dan menutup radial menu
   2. Mengubah ikon tombol RX
   3. Menutup menu saat link dipilih
   4. Menutup menu saat klik di luar area
   5. Menutup menu menggunakan tombol Escape
   6. Memberikan status aktif pada menu
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    // ======================================================
    // ELEMENT REFERENCES
    // ======================================================

    const radialSidebar = document.getElementById("radialSidebar");
    const radialToggle = document.getElementById("radialToggle");
    const radialMenu = document.getElementById("radialMenu");

    if (!radialSidebar || !radialToggle || !radialMenu) {
        console.warn("REXTECH: Elemen radial sidebar tidak ditemukan.");
        return;
    }

    const radialItems = radialMenu.querySelectorAll(".radial-item");
    const toggleIcon = radialToggle.querySelector(".radial-toggle-icon");


    // ======================================================
    // OPEN RADIAL MENU
    // ======================================================

    function openRadialMenu() {
        radialSidebar.classList.add("active");

        radialToggle.setAttribute("aria-expanded", "true");

        if (toggleIcon) {
            toggleIcon.textContent = "×";
        }
    }


    // ======================================================
    // CLOSE RADIAL MENU
    // ======================================================

    function closeRadialMenu() {
        radialSidebar.classList.remove("active");

        radialToggle.setAttribute("aria-expanded", "false");

        if (toggleIcon) {
            toggleIcon.textContent = "+";
        }
    }


    // ======================================================
    // TOGGLE RADIAL MENU
    // ======================================================

    radialToggle.addEventListener("click", function (event) {
        event.stopPropagation();

        const isOpen = radialSidebar.classList.contains("active");

        if (isOpen) {
            closeRadialMenu();
        } else {
            openRadialMenu();
        }
    });


    // ======================================================
    // RADIAL MENU ITEM CLICK
    // ======================================================

    radialItems.forEach(function (item) {
        item.addEventListener("click", function () {
            const targetId = item.getAttribute("href");

            // Menghapus status aktif dari semua item
            radialItems.forEach(function (otherItem) {
                otherItem.classList.remove("active");
            });

            // Memberikan status aktif pada item terpilih
            item.classList.add("active");

            // Menutup radial menu setelah link dipilih
            closeRadialMenu();

            // Navigasi menuju section yang dipilih
            if (targetId && targetId.startsWith("#")) {
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                    history.replaceState(null, "", targetId);
                }
            }
        });
    });


    // ======================================================
    // CLOSE WHEN CLICKING OUTSIDE
    // ======================================================

    document.addEventListener("click", function (event) {
        const clickedInsideSidebar = radialSidebar.contains(event.target);

        if (!clickedInsideSidebar) {
            closeRadialMenu();
        }
    });


    // ======================================================
    // CLOSE WITH ESCAPE KEY
    // ======================================================

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeRadialMenu();
        }
    });


    // ======================================================
    // ACTIVE MENU BASED ON CURRENT SECTION
    // ======================================================

    const sections = document.querySelectorAll("section[id]");

    if ("IntersectionObserver" in window && sections.length > 0) {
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
                    const currentSectionId = visibleSections[0].target.id;

                    radialItems.forEach(function (item) {
                        const itemTarget = item.getAttribute("href");

                        item.classList.toggle(
                            "active",
                            itemTarget === "#" + currentSectionId
                        );
                    });
                }
            },
            {
                root: null,
                rootMargin: "-25% 0px -55% 0px",
                threshold: [0, 0.1, 0.25, 0.5, 0.75]
            }
        );

        sections.forEach(function (section) {
            sectionObserver.observe(section);
        });
    }


    // ======================================================
    // INITIALIZATION
    // ======================================================

    closeRadialMenu();

    console.log("REXTECH radial-sidebar.js berhasil dijalankan.");
});
