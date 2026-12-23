
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. INITIAL SETUP
    // ==========================================

    console.log("Christmas lock page loaded!");

    // Spring Boot API endpoint
    const API_URL = "/api/unlock";

    // Get elements from index.html
    const lockPage = document.getElementById("lock-page");
    const pad = document.getElementById("pad");
    const dots = document.querySelectorAll("#dots span");
    const dotsContainer = document.getElementById("dots");
    const message = document.getElementById("message");

    // PIN and animation controls
    let pin = "";
    let isChecking = false;
    let isUnlocking = false;

    // Check that the required HTML elements exist
    if (!lockPage || !pad || dots.length !== 6) {
        console.error("Lock page elements are missing. Check your HTML IDs.");
        return;
    }


    // ==========================================
    // 2. UPDATE PASSWORD DOTS
    // ==========================================

    function drawDots() {

        dots.forEach(function (dot, index) {

            dot.classList.toggle("filled", index < pin.length);

        });

    }


    // ==========================================
    // 3. KEYPAD BUTTON FUNCTIONALITY
    // ==========================================

    pad.addEventListener("click", function (event) {

        const button = event.target.closest("button");

        if (!button || isChecking || isUnlocking) {
            return;
        }

        // Clear previous error message
        if (message) {
            message.textContent = "";
            message.classList.remove("visible");
        }

        // DELETE BUTTON
        if (button.id === "del") {

            pin = pin.slice(0, -1);
            drawDots();

            return;
        }

        if(button.id==="enter"){
            verifyPassword();
            return;
        }
        // Get the clicked number
        const digit = button.textContent.trim();

        // Only accept single digits
        if (!/^\d$/.test(digit)) {
            return;
        }

        // Maximum of six digits
        if (pin.length < 6) {

            pin += digit;
            drawDots();

        }

        // Automatically validate after six digits
        if (pin.length === 6) {

            verifyPassword();

        }

    });


    // ==========================================
    // 4. CONNECT TO SPRING BOOT BACKEND
    // ==========================================

    async function verifyPassword() {

        isChecking = true;

        try {

            console.log("Sending PIN to Spring Boot...");

            const response = await fetch(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    password: pin
                })

            });

            // Incorrect PIN
            if (response.status === 401) {

                showError("Wrong password! Try again ❤️");

                return;
            }

            // Handle other server errors
            if (!response.ok) {

                showError("Something went wrong. Please try again.");

                console.error("Server error:", response.status);

                return;
            }

            // Read the Christmas messages returned by Java
            const wishes = await response.json();

            console.log("Backend validation successful!");
            console.log("Christmas wishes:", wishes);

            // Correct PIN: unlock the page
            unlockChristmas();

        } catch (error) {

            console.error("Backend connection failed:", error);

            showError("Cannot connect to the server. Please try again.");

        }

    }


    // ==========================================
    // 5. WRONG PASSWORD ANIMATION
    // ==========================================

    function showError(errorText) {

        if (message) {

            message.textContent = errorText;
            message.classList.add("visible");

        }

        // Shake the lock screen
        lockPage.classList.add("shake");

        // Turn dots red
        if (dotsContainer) {
            dotsContainer.classList.add("wrong");
        }

        // Reset after one second
        setTimeout(function () {

            lockPage.classList.remove("shake");

            if (dotsContainer) {
                dotsContainer.classList.remove("wrong");
            }

            pin = "";

            drawDots();

            if (message) {
                message.classList.remove("visible");
            }

            isChecking = false;

        }, 1200);

    }


    // ==========================================
    // 6. UNLOCK CHRISTMAS PAGE
    // ==========================================

    function unlockChristmas() {

        if (isUnlocking) {
            return;
        }

        isUnlocking = true;

        console.log("Unlocking Christmas surprise...");

        // Start the fade-out and zoom animation
        lockPage.classList.add("unlocking");

        // Create golden sparkles
        createSparkles();

        // Redirect to main.html
        setTimeout(function () {

            window.location.href = "main.html";

        }, 800);

    }


    // ==========================================
    // 7. GOLDEN SPARKLE ANIMATION
    // ==========================================

    function createSparkles() {

        const symbols = ["✨", "⭐", "❄", "✦", "🌟"];

        for (let i = 0; i < 40; i++) {

            const sparkle = document.createElement("span");

            sparkle.className = "sparkle";

            sparkle.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            sparkle.style.left = Math.random() * 100 + "vw";
            sparkle.style.top = Math.random() * 100 + "vh";

            document.body.appendChild(sparkle);

            setTimeout(function () {

                sparkle.remove();

            }, 2500);

        }

    }


    // ==========================================
    // 8. CHRISTMAS SNOWFALL
    // ==========================================

    function createSnowflakes() {

        const snowSymbols = ["❄", "❅", "❆", "✧"];

        setInterval(function () {

            const snow = document.createElement("span");

            snow.className = "snowflake";

            snow.textContent =
                snowSymbols[Math.floor(Math.random() * snowSymbols.length)];

            snow.style.left = Math.random() * 100 + "vw";

            snow.style.fontSize =
                (10 + Math.random() * 18) + "px";

            snow.style.animationDuration =
                (4 + Math.random() * 5) + "s";

            document.body.appendChild(snow);

            setTimeout(function () {

                snow.remove();

            }, 10000);

        }, 350);

    }


    // ==========================================
    // 9. START THE LOCK PAGE
    // ==========================================

    drawDots();

    createSnowflakes();

    console.log("Keypad ready. Waiting for PIN...");

});
