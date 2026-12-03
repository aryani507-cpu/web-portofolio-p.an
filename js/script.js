document.addEventListener("DOMContentLoaded", () => {
    // 1. Muat Header & tandai menu aktif setelah header berhasil dirender
    const headerTarget = document.getElementById("header-placeholder");
    if (headerTarget) {
        fetch("components/header.html")
            .then((res) => res.text())
            .then((html) => {
                headerTarget.innerHTML = html;

                const currentPage =
                    window.location.pathname.split("/").pop() || "index.html";
                headerTarget.querySelectorAll(".nav-links a").forEach((link) => {
                    if (link.getAttribute("href") === currentPage) {
                        link.classList.add("active");
                    }
                });
            });
    }

    // 2. Muat Footer
    const footerTarget = document.getElementById("footer-placeholder");
    if (footerTarget) {
        fetch("components/footer.html")
            .then((res) => res.text())
            .then((html) => {
                footerTarget.innerHTML = html;
            });
    }

    // 3. Fungsi bantu salin teks (untuk Email & No. Telp)
    function setupCopyButton(btnId, textId) {
        const btn = document.getElementById(btnId);
        const textEl = document.getElementById(textId);
        if (btn && textEl) {
            btn.addEventListener("click", () => {
                navigator.clipboard.writeText(textEl.textContent.trim()).then(() => {
                    const originalLabel = btn.textContent;
                    btn.textContent = "Tersalin! ✦";
                    setTimeout(() => {
                        btn.textContent = originalLabel;
                    }, 2000);
                });
            });
        }
    }

    setupCopyButton("copyEmailBtn", "emailText");
    setupCopyButton("copyPhoneBtn", "phoneText");

    // 4. Penanganan submit form kontak (simulasi front-end)
    const contactForm = document.getElementById("contactForm");
    const feedbackBox = document.getElementById("formFeedback");

    if (contactForm && feedbackBox) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const senderName = document.getElementById("name").value.trim();
            feedbackBox.textContent = `✦ Terima kasih, ${senderName}! Pesan kamu telah diterima (mode template).`;
            feedbackBox.classList.add("show");
            contactForm.reset();

            setTimeout(() => {
                feedbackBox.classList.remove("show");
            }, 5000);
        });
    }

    // 5. Animasi Fade-Out saat berpindah halaman internal
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        if (!link) return;

        const href = link.getAttribute('href');
        if (
            !href ||
            href.startsWith('#') ||
            href.startsWith('mailto:') ||
            href.startsWith('tel:') ||
            link.target === '_blank' ||
            e.ctrlKey ||
            e.metaKey ||
            e.shiftKey ||
            e.button !== 0
        ) {
            return;
        }

        const targetUrl = new URL(link.href, window.location.origin);

        // Jalankan fade-out hanya untuk perpindahan ke halaman HTML internal
        if (targetUrl.origin === window.location.origin) {
            if (targetUrl.pathname === window.location.pathname && targetUrl.hash) {
                return;
            }

            e.preventDefault();
            document.body.classList.add('fade-out');

            setTimeout(() => {
                window.location.href = targetUrl.href;
            }, 250);
        }
    });
    // Mengembalikan tampilan jika pengguna menekan tombol Back di browser
    window.addEventListener('pageshow', (e) => {
        if (e.persisted) {
            document.body.classList.remove('fade-out');
        }
    });
});