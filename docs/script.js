document.addEventListener("DOMContentLoaded", () => {

    // 1. NEW YEAR COUNTDOWN — IST

    const newYear = new Date(
        "2027-01-01T00:00:00+05:30"
    ).getTime();

    const days = document.getElementById("days");
    const hours = document.getElementById("hours");
    const minutes = document.getElementById("minutes");
    const seconds = document.getElementById("seconds");

    const countdownScreen =
        document.getElementById("countdownScreen");

    const enterButton =
        document.getElementById("enterButton");

    const passwordScreen =
        document.getElementById("passwordScreen");

    let countdownTimer;

    function updateCountdown() {

        const distance = newYear - Date.now();

        if (distance <= 0) {

            days.textContent = "00";
            hours.textContent = "00";
            minutes.textContent = "00";
            seconds.textContent = "00";

            enterButton.disabled = false;
            enterButton.textContent = "Enter 2027 ♡";

            clearInterval(countdownTimer);

            return;
        }

        days.textContent = String(
            Math.floor(distance / 86400000)
        ).padStart(2, "0");

        hours.textContent = String(
            Math.floor(distance / 3600000) % 24
        ).padStart(2, "0");

        minutes.textContent = String(
            Math.floor(distance / 60000) % 60
        ).padStart(2, "0");

        seconds.textContent = String(
            Math.floor(distance / 1000) % 60
        ).padStart(2, "0");
    }

    updateCountdown();

    if (Date.now() < newYear) {
        countdownTimer = setInterval(
            updateCountdown, 1000
        );
    }

    enterButton.addEventListener("click", () => {

        if (Date.now() < newYear) return;

        countdownScreen.hidden = true;
        passwordScreen.hidden = false;

        window.scrollTo(0, 0);
    });


    // 2. PASSWORD — 1624

    const passwordInput =
        document.getElementById("passwordInput");

    const unlockButton =
        document.getElementById("unlockButton");

    const passwordError =
        document.getElementById("passwordError");

    const mainWebsite =
        document.getElementById("mainWebsite");

    function unlockWebsite() {

        if (passwordInput.value === "1624") {

           passwordScreen.hidden = true;
mainWebsite.hidden = false;

showScreen(2);

const goodbye = document.getElementById("goodbyeSection");
goodbye.classList.add("show");
goodbye.scrollTop = 0;
        } else {

            passwordError.textContent =
                "That's not the password ♡";

            passwordInput.classList.add("shake");

            setTimeout(() => {
                passwordInput.classList.remove("shake");
            }, 400);
        }
    }

    unlockButton.addEventListener(
        "click", unlockWebsite
    );

    passwordInput.addEventListener(
        "keydown", event => {

            if (event.key === "Enter") {
                unlockWebsite();
            }
        }
    );


    // 3. EXACT PHOTO LIST
    // d5 to d9 are intentionally missing

    const photos = [
        "d1.jpeg",
        "d2.jpeg",
        "d3.jpeg",
        "d4.jpeg",
        "d10.jpeg",
        "d11.jpeg",
        "d12.jpeg",
        "d13.jpeg",
        "d14.jpeg",
        "d15.jpeg",
        "d16.jpeg",
        "d17.jpeg",
        "d18.jpeg",
        "d19.jpeg",
        "d20.jpeg",
        "d21.jpeg",
        "d22.jpeg",
        "d23.jpeg",
        "d24.jpeg",
        "d25.jpeg",
        "d26.jpeg",
        "d27.jpeg",
        "d28.jpeg",
        "d29.jpeg",
        "d30.jpeg",
        "d31.jpeg",
        "d32.jpeg",
        "d33.jpeg",
        "d34.jpeg",
        "d35.jpeg",
        "d36.jpeg",
        "d37.jpeg",
        "d38.jpeg",
        "d39.jpeg",
        "d40.jpeg",
        "d41.jpeg",
        "d42.jpeg",
        "d43.jpeg",
        "d44.jpeg",
        "d45.jpeg",
        "d46.jpeg",
        "d47.jpeg",
        "d48.jpeg",
        "d49.jpeg"
    ];

    // 4. THREE MOVING PHOTO STRIPS

    const tracks = [
        document.getElementById("strip1"),
        document.getElementById("strip2"),
        document.getElementById("strip3")
    ];


    // Photo strips activation
const memoriesContainer =
    document.getElementById("memoriesContainer");

const photoOverlay =
    document.getElementById("photoOverlay");

photoOverlay.addEventListener("click", () => {
    memoriesContainer.classList.remove("locked");
    memoriesContainer.classList.add("unlocked");
});
    
    // 15 + 15 + 14 = 44 images

    const groups = [
        photos.slice(0, 15),
        photos.slice(15, 30),
        photos.slice(30)
    ];

    tracks.forEach((track, index) => {

        track.style.gap = "0";

        // Duplicate the group for infinite scrolling

        for (let copy = 0; copy < 2; copy++) {

            const group = document.createElement("div");

            group.style.display = "flex";
            group.style.flexDirection = "column";
            group.style.gap = "var(--photo-gap, 14px)";
            group.style.paddingBottom =
                "var(--photo-gap, 14px)";

            groups[index].forEach(filename => {

                const img =
                    document.createElement("img");

                img.src =
                    `assets/images/${filename}`;

                img.alt = "A memory from 2026";

                img.className = "memory-photo";

                img.draggable = false;

                img.onerror = () => img.remove();

                group.appendChild(img);
            });

            track.appendChild(group);
        }
    });


    // 5. GOLDEN BACKGROUND PARTICLES

    const particles =
        document.getElementById("particles");

    for (let i = 0; i < 35; i++) {

        const particle =
            document.createElement("span");

        const size = Math.random() * 3 + 1;

        particle.className = "particle";

        particle.style.left =
            `${Math.random() * 100}%`;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        particle.style.animationDuration =
            `${Math.random() * 10 + 8}s`;

        particle.style.animationDelay =
            `${Math.random() * -15}s`;

        particles.appendChild(particle);
    }


const screenIds = [
    "countdownScreen",
    "passwordScreen",
    "goodbyeSection",
    "memoriesSection",
    "wishesSection",
    "promiseSection",
    "giftSection"
];

let currentScreen = 0;

function showScreen(index) {
    if (index < 0 || index >= screenIds.length) return;

    screenIds.forEach((id, i) => {
        const screen = document.getElementById(id);
        if (!screen) return;

        screen.hidden = i !== index;

        if (i === index) {
            screen.classList.add("show");
        }
    });

    currentScreen = index;

    const backButton = document.getElementById("backButton");

    if (backButton) {
        backButton.style.display = index === 0 ? "none" : "block";
    }
}

function nextScreen() {
    showScreen(currentScreen + 1);
}

function previousScreen() {
    showScreen(currentScreen - 1);
}
    window.nextScreen = nextScreen;
window.previousScreen = previousScreen;

document.getElementById("backButton")
    ?.addEventListener("click", previousScreen);

    // 7. SCROLL REVEAL AND FLOWERS

    const flowers =
        document.getElementById("flowers");

    const wishesSection =
        document.getElementById("wishesSection");

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("show");

                if (entry.target === wishesSection) {
                    flowers.classList.add("bloom");
                }

                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.2
        }
    );

    document.querySelectorAll(".reveal")
        .forEach(element => {

            observer.observe(element);
        });

    observer.observe(wishesSection);


    // 8. BACKGROUND MUSIC
 const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

    music.volume = 0.4;

    musicToggle.addEventListener("click", async () => {

        if (music.paused) {

            try {

                await music.play();

                musicToggle.classList.add("playing");

                musicToggle.textContent = "♫";

            } catch (error) {

                console.log(
                    "Check assets/music.mp3",
                    error
                );
            }

        } else {

            music.pause();

            musicToggle.classList.remove("playing");

            musicToggle.textContent = "♫";
        }
    });


    // 9. OPEN GIFT BOX

    const giftBox =
        document.getElementById("giftBox");

    const openGiftButton =
        document.getElementById("openGiftButton");

    const scratchContainer =
        document.getElementById("scratchContainer");

    openGiftButton.addEventListener("click", () => {

        giftBox.classList.add("opened");

        openGiftButton.disabled = true;

        setTimeout(() => {

            giftBox.hidden = true;
            openGiftButton.hidden = true;

            scratchContainer.hidden = false;

            initializeScratchCard();

            scratchContainer.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 900);
    });


    // 10. INTERACTIVE SCRATCH CARD

    const canvas =
        document.getElementById("scratchCanvas");

    const ctx = canvas.getContext("2d");

    let scratching = false;
    let revealed = false;

    function initializeScratchCard() {

        const rect = canvas.getBoundingClientRect();

        canvas.width = Math.round(rect.width);
        canvas.height = Math.round(rect.height);

        // Golden scratchable surface

        const gradient = ctx.createLinearGradient(
            0, 0, canvas.width, canvas.height
        );

        gradient.addColorStop(0, "#8D642C");
        gradient.addColorStop(0.25, "#F6D88D");
        gradient.addColorStop(0.5, "#C49A51");
        gradient.addColorStop(0.75, "#FBE5AC");
        gradient.addColorStop(1, "#8D642C");

        ctx.fillStyle = gradient;

        ctx.fillRect(
            0, 0, canvas.width, canvas.height
        );

        // Golden texture

        for (let i = 0; i < 2000; i++) {

            ctx.fillStyle =
                "rgba(255,255,255,0.18)";

            ctx.fillRect(
                Math.random() * canvas.width,
                Math.random() * canvas.height,
                2,
                2
            );
        }

        ctx.fillStyle = "#4A0D20";

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.font = "bold 23px Georgia";

        ctx.fillText(
            "SCRATCH HERE",
            canvas.width / 2,
            canvas.height / 2 - 12
        );

        ctx.font = "13px Georgia";

        ctx.fillText(
            "Your surprise awaits ♡",
            canvas.width / 2,
            canvas.height / 2 + 20
        );

        ctx.globalCompositeOperation =
            "destination-out";

        ctx.lineWidth = 42;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
    }

    function scratch(event) {

        if (!scratching || revealed) return;

        const rect = canvas.getBoundingClientRect();

        const x = (event.clientX - rect.left)
            * canvas.width / rect.width;

        const y = (event.clientY - rect.top)
            * canvas.height / rect.height;

        ctx.lineTo(x, y);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x, y);
    }

    canvas.addEventListener("pointerdown", event => {

        if (revealed) return;

        event.preventDefault();

        scratching = true;

        canvas.setPointerCapture(event.pointerId);

        ctx.beginPath();

        scratch(event);
    });

    canvas.addEventListener(
        "pointermove", scratch
    );

    function stopScratching() {

        if (!scratching) return;

        scratching = false;

        const pixels = ctx.getImageData(
            0, 0, canvas.width, canvas.height
        ).data;

        let cleared = 0;

        for (let i = 3; i < pixels.length; i += 4) {

            if (pixels[i] === 0) {
                cleared++;
            }
        }

        const percentage =
            cleared / (pixels.length / 4);

        // Reveal automatically after 45% scratched

        if (percentage >= 0.45) {

            revealed = true;

            canvas.classList.add("revealed");
        }
    }

    canvas.addEventListener(
        "pointerup", stopScratching
    );

    canvas.addEventListener(
        "pointercancel", stopScratching
    );

    canvas.addEventListener(
        "lostpointercapture", stopScratching
    );
    showScreen(0);

});




