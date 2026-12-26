/* ==========================================
   DIGITTECH - JAVASCRIPT COMMUN
   Version : refonte bleu / blanc
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ======================================
       1. MENU LATERAL
    ====================================== */

    const sideMenu = document.getElementById("sideMenu");
    const menuBtn = document.querySelector(".menu-btn");

    window.toggleMenu = function () {
        if (!sideMenu) return;

        const isOpen = sideMenu.classList.toggle("active");

        if (menuBtn) {
            menuBtn.setAttribute("aria-expanded", String(isOpen));
        }
    };

    function closeMenu() {
        if (!sideMenu) return;

        sideMenu.classList.remove("active");

        if (menuBtn) {
            menuBtn.setAttribute("aria-expanded", "false");
        }
    }

    if (sideMenu) {
        sideMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });
    }

    document.addEventListener("click", function (event) {
        if (
            sideMenu &&
            !sideMenu.contains(event.target) &&
            menuBtn &&
            !menuBtn.contains(event.target)
        ) {
            closeMenu();
        }
    });

    /* ======================================
       2. NAVIGATION BLEU / BLANC
    ====================================== */

    const navbar = document.querySelector(".navbar");

    function updateNavbar() {
        if (!navbar) return;

        navbar.style.background = "rgba(255,255,255,.96)";
        navbar.style.boxShadow =
            window.scrollY > 40
                ? "0 5px 22px rgba(20,50,90,.10)"
                : "0 3px 18px rgba(20,50,90,.05)";
    }

    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });

    updateNavbar();

    /* ======================================
       3. APPARITION DES SECTIONS
    ====================================== */

    const animatedElements =
        document.querySelectorAll("section, .card");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        animatedElements.forEach(element => {
            element.classList.add("hidden");
            observer.observe(element);
        });

    } else {
        animatedElements.forEach(element => {
            element.classList.remove("hidden");
            element.classList.add("show");
        });
    }

    /* ======================================
       4. COMPTEURS
    ====================================== */

    document.querySelectorAll(".stats h1, .stats h3")
        .forEach(stat => {

            const originalText = stat.textContent.trim();
            const value = parseInt(
                originalText.replace(/\s/g, ""),
                10
            );

            if (isNaN(value) || value <= 0) return;

            const suffix = originalText.replace(
                /^[^\d]*[\d\s,.]+/,
                ""
            );

            let count = 0;
            const step = Math.max(1, Math.ceil(value / 70));

            const timer = setInterval(() => {
                count = Math.min(count + step, value);

                stat.textContent =
                    count === value
                        ? originalText
                        : count + suffix;

                if (count >= value) {
                    clearInterval(timer);
                }
            }, 30);
        });

    /* ======================================
       5. BOUTON WHATSAPP FLOTTANT
    ====================================== */

    const floating = document.querySelector(".floating");

    function updateFloatingButton() {
        if (!floating) return;

        floating.style.display =
            window.scrollY > 300 ? "flex" : "none";
    }

    if (floating) {
        window.addEventListener(
            "scroll",
            updateFloatingButton,
            { passive: true }
        );

        updateFloatingButton();
    }

    /* ======================================
       6. DEFILEMENT FLUIDE
    ====================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (event) {

            const href = this.getAttribute("href");

            if (!href || href === "#") return;

            const target = document.getElementById(
                href.substring(1)
            );

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });

    /* ======================================
       7. AGRANDISSEMENT DES IMAGES
    ====================================== */

    document.querySelectorAll(".gallery img").forEach(img => {

        img.style.cursor = "zoom-in";

        img.addEventListener("click", function () {

            const viewer = document.createElement("div");

            viewer.style.cssText = `
                position:fixed;
                inset:0;
                width:100%;
                height:100%;
                background:rgba(8,20,45,.94);
                display:flex;
                align-items:center;
                justify-content:center;
                padding:20px;
                z-index:99999;
                cursor:zoom-out;
            `;

            const image = document.createElement("img");

            image.src = this.src;
            image.alt = this.alt || "Image agrandie";

            image.style.cssText = `
                max-width:100%;
                max-height:90%;
                object-fit:contain;
                border-radius:12px;
            `;

            viewer.appendChild(image);
            document.body.appendChild(viewer);

            viewer.addEventListener("click", () => {
                viewer.remove();
            });
        });
    });

});

/* ==========================================
   8. MODALES
========================================== */

window.openModal = function (id) {
    const modal = document.getElementById(id);

    if (!modal) return;

    modal.style.display = "block";
    document.body.style.overflow = "hidden";
};

function stopMusicModalAudio() {
    const musicModal = document.getElementById("musicModal");
    if (!musicModal) return;

    musicModal.querySelectorAll("audio").forEach(audio => {
        audio.pause();
        audio.currentTime = 0;
    });
}

window.closeModal = function (id) {
    const modal = document.getElementById(id);

    if (!modal) return;

    if (id === "musicModal") {
        stopMusicModalAudio();
    }

    modal.style.display = "none";

    const visibleModal = Array.from(
        document.querySelectorAll(".modal")
    ).some(item => getComputedStyle(item).display !== "none");

    if (!visibleModal) {
        document.body.style.overflow = "";
    }
};

document.addEventListener("click", function (event) {

    if (!event.target.classList.contains("modal")) return;

    if (event.target.id === "musicModal") {
        stopMusicModalAudio();
    }

    event.target.style.display = "none";
    document.body.style.overflow = "";

});

document.addEventListener("keydown", function (event) {

    if (event.key !== "Escape") return;

    document.querySelectorAll(".modal").forEach(modal => {
        if (modal.id === "musicModal") {
            stopMusicModalAudio();
        }
        modal.style.display = "none";
    });

    document.body.style.overflow = "";
});


/* ==================================================
   VIDEO IA — PAUSE AUTOMATIQUE HORS ECRAN
================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const videoModal = document.getElementById("videoModal");

    if (!videoModal || !("IntersectionObserver" in window)) return;

    const demoVideos = videoModal.querySelectorAll(".modal-media-grid video");

    const videoObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (!entry.isIntersecting || entry.intersectionRatio < 0.05) {
                entry.target.pause();
            }

        });

    }, {
        threshold: [0, 0.05]
    });

    demoVideos.forEach(function (video) {
        videoObserver.observe(video);
    });

});


/* ==================================================
   ACCUEIL — LECTURE ET PAUSE AUTOMATIQUES
================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const homeVideo = document.querySelector(".hero-media video");

    if (!homeVideo) return;

    homeVideo.muted = true;
    homeVideo.playsInline = true;

    function startHomeVideo() {
        if (document.hidden) return;

        homeVideo.play().catch(function (error) {
            console.log("Lecture automatique en attente :", error);
        });
    }

    if ("IntersectionObserver" in window) {

        const homeVideoObserver = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting && entry.intersectionRatio >= 0.05) {
                    startHomeVideo();
                } else {
                    homeVideo.pause();
                }

            });

        }, { threshold: [0, 0.05] });

        homeVideoObserver.observe(homeVideo);

    } else {
        startHomeVideo();
    }

    document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
            homeVideo.pause();
        } else {
            startHomeVideo();
        }
    });

});

/* ==================================================
   ACCUEIL — ACTIVATION DU SON
================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const video = document.querySelector(".hero-media video");
    const button = document.querySelector(".video-audio-toggle");

    if (!video || !button) return;

    button.addEventListener("click", async function () {

        if (video.muted) {
            video.muted = false;
            video.volume = 1;

            try {
                await video.play();
                button.innerHTML = '<i class="fa-solid fa-volume-xmark"></i> Couper le son';
                button.setAttribute("aria-pressed", "true");
            } catch (error) {
                video.muted = true;
                button.innerHTML = '<i class="fa-solid fa-volume-high"></i> Activer le son';
                button.setAttribute("aria-pressed", "false");
            }

        } else {
            video.muted = true;
            button.innerHTML = '<i class="fa-solid fa-volume-high"></i> Activer le son';
            button.setAttribute("aria-pressed", "false");
        }

    });

});

/* MUSIQUE IA — UN SEUL AUDIO À LA FOIS */
document.addEventListener("DOMContentLoaded", function () {
    const musicModal = document.getElementById("musicModal");
    if (!musicModal) return;

    const audioPlayers = musicModal.querySelectorAll("audio");

    audioPlayers.forEach(function (currentAudio) {
        currentAudio.addEventListener("play", function () {
            audioPlayers.forEach(function (otherAudio) {
                if (otherAudio !== currentAudio) {
                    otherAudio.pause();
                }
            });
        });
    });
});
