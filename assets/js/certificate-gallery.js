
/* ==========================================================
   REXTECH - CERTIFICATE GALLERY
   PDF.js Preview + Certificate Document Viewer
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const gallery = document.querySelector(".certification-grid");

    if (!gallery) {
        console.warn("REXTECH: Certificate gallery tidak ditemukan.");
        return;
    }

    const certificates = [
        {
            number: "01",
            title: "Associate Data Scientist",
            category: "SERTIFIKAT PELATIHAN",
            organization: "Digital Talent Scholarship 2024 · BBPSDMP Makassar",
            date: "22–27 April 2024 · 30 Jam Pelatihan",
            description:
                "Pelatihan Data Science yang mencakup konsep dasar, pengumpulan dan validasi data, data cleaning, pembangunan model, serta evaluasi hasil pemodelan.",
            type: "pdf",
            file: "assets/documents/associate-data-scientist.pdf",
            status: "Pelatihan selesai"
        },
        {
            number: "02",
            title: "Junior Network Administrator",
            category: "SERTIFIKAT PELATIHAN",
            organization: "Digital Talent Scholarship 2023",
            date: "4–8 April 2023 · 24 Jam Pelatihan",
            description:
                "Pelatihan administrasi jaringan yang mencakup pengalamatan jaringan, jaringan nirkabel, konfigurasi switch, dan routing.",
            type: "pdf",
            file: "assets/documents/junior-network-administrator-training.pdf",
            status: "Pelatihan selesai"
        },
        {
            number: "03",
            title: "Junior Network Administrator",
            category: "SERTIFIKAT KOMPETENSI",
            organization: "BNSP · LSP Teknologi Digital",
            date: "Diterbitkan 13 April 2023 · Masa berlaku 3 tahun",
            description:
                "Sertifikat kompetensi bidang Rekayasa Jaringan Komputer dengan kualifikasi Junior Network Administrator. Masa berlaku telah berakhir pada 13 April 2026.",
            type: "pdf",
            file: "assets/documents/junior-network-administrator-competency.pdf",
            status: "Riwayat kompetensi"
        },
        {
            number: "04",
            title: "Wisudawan Berprestasi",
            category: "PENGHARGAAN AKADEMIK",
            organization: "Universitas Handayani Makassar",
            date: "31 Oktober 2026",
            description:
                "Piagam penghargaan sebagai Wisudawan Berprestasi Universitas Handayani Makassar.",
            type: "image",
            file: "assets/images/certificates/wisudawan-berprestasi.jpg",
            status: "Penghargaan akademik"
        }
    ];

    // ======================================================
    // PDF.JS CONFIGURATION
    // ======================================================

    const pdfLibraryAvailable =
        typeof window.pdfjsLib !== "undefined";

    if (pdfLibraryAvailable) {
        pdfjsLib.GlobalWorkerOptions.workerSrc =
            "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    } else {
        console.warn("REXTECH: PDF.js tidak berhasil dimuat.");
    }


    // ======================================================
    // CREATE CERTIFICATE CARD
    // ======================================================

    function createCertificateCard(certificate) {
        const preview = certificate.type === "image"
            ? `
                <div class="certificate-preview">
                    <img
                        src="${certificate.file}"
                        alt="Dokumen ${certificate.title}"
                        loading="lazy">
                    <span class="certificate-preview-label">
                        IMAGE PREVIEW
                    </span>
                </div>
            `
            : `
                <div
                    class="certificate-preview certificate-pdf-preview"
                    data-pdf="${certificate.file}">

                    <canvas class="certificate-pdf-canvas"></canvas>

                    <div class="certificate-pdf-loading">
                        <span class="certificate-pdf-icon">PDF</span>
                        <span>Memuat pratinjau...</span>
                    </div>

                    <div class="certificate-pdf-error" hidden>
                        Pratinjau tidak tersedia
                    </div>

                    <span class="certificate-preview-label">
                        PDF PREVIEW
                    </span>
                </div>
            `;

        return `
            <article class="certification-card certificate-gallery-card">
                ${preview}

                <div class="certificate-card-content">

                    <span class="certification-number">
                        CERTIFICATE / ${certificate.number}
                    </span>

                    <span class="certification-type">
                        ${certificate.category}
                    </span>

                    <h3>${certificate.title}</h3>

                    <p class="certificate-organization">
                        ${certificate.organization}
                    </p>

                    <p class="certificate-date">
                        ${certificate.date}
                    </p>

                    <p class="certificate-description">
                        ${certificate.description}
                    </p>

                    <div class="certificate-card-footer">

                        <span class="certificate-status">
                            ${certificate.status}
                        </span>

                        <a
                            href="${certificate.file}"
                            class="certificate-view-button"
                            target="_blank"
                            rel="noopener noreferrer">

                            Lihat Dokumen <span>↗</span>

                        </a>

                    </div>
                </div>
            </article>
        `;
    }


    // ======================================================
    // RENDER PDF FIRST PAGE
    // ======================================================

    async function renderPdfPreview(previewElement) {
        if (!pdfLibraryAvailable) return;

        const pdfUrl = previewElement.dataset.pdf;
        const canvas = previewElement.querySelector(
            ".certificate-pdf-canvas"
        );

        const loading = previewElement.querySelector(
            ".certificate-pdf-loading"
        );

        const error = previewElement.querySelector(
            ".certificate-pdf-error"
        );

        if (!pdfUrl || !canvas) return;

        try {
            const pdf = await pdfjsLib.getDocument(pdfUrl).promise;

            // Ambil halaman pertama
            const page = await pdf.getPage(1);

            const containerWidth =
                previewElement.clientWidth || 350;

            const baseViewport = page.getViewport({
                scale: 1
            });

            const scale = Math.min(
                (containerWidth - 28) / baseViewport.width,
                1.5
            );

            const viewport = page.getViewport({
                scale: scale
            });

            const pixelRatio = Math.min(
                window.devicePixelRatio || 1,
                2
            );

            const context = canvas.getContext("2d");

            canvas.width = Math.floor(
                viewport.width * pixelRatio
            );

            canvas.height = Math.floor(
                viewport.height * pixelRatio
            );

            canvas.style.width = viewport.width + "px";
            canvas.style.height = viewport.height + "px";

            await page.render({
                canvasContext: context,
                viewport: viewport,
                transform: [
                    pixelRatio, 0,
                    0, pixelRatio,
                    0, 0
                ]
            }).promise;

            canvas.classList.add("loaded");

            if (loading) {
                loading.style.display = "none";
            }

        } catch (err) {
            console.error(
                "REXTECH: Gagal memuat PDF:",
                pdfUrl,
                err
            );

            if (loading) {
                loading.style.display = "none";
            }

            if (error) {
                error.hidden = false;
            }
        }
    }


    // ======================================================
    // INITIALIZE GALLERY
    // ======================================================

    gallery.innerHTML = certificates
        .map(createCertificateCard)
        .join("");

    gallery.classList.add("certificate-gallery-ready");

    // Render setiap halaman pertama PDF
    const pdfPreviews = gallery.querySelectorAll(
        ".certificate-pdf-preview"
    );

    pdfPreviews.forEach(function (preview) {
        renderPdfPreview(preview);
    });

    console.log("REXTECH: Galeri sertifikat berhasil ditampilkan.");
});
