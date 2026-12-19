
/* ==========================================
   R STAR AI SOLUTION
   COMPLETE WEBSITE JAVASCRIPT
========================================== */


/* ==========================================
   1. CURRENT YEAR
========================================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* ==========================================
   2. MOBILE NAVIGATION MENU
========================================== */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {

        navigation.classList.toggle("active");

        menuToggle.textContent =
            navigation.classList.contains("active") ? "✕" : "☰";

    });

    navigation.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navigation.classList.remove("active");
            menuToggle.textContent = "☰";

        });

    });

}


/* ==========================================
   3. LANGUAGE TOGGLE - ENGLISH / TAMIL
========================================== */

const languageToggle = document.getElementById("languageToggle");

let currentLanguage = "en";

if (languageToggle) {

    languageToggle.addEventListener("click", function () {

        currentLanguage =
            currentLanguage === "en" ? "ta" : "en";

        document.querySelectorAll("[data-en][data-ta]")
            .forEach(function (element) {

                element.textContent =
                    element.getAttribute("data-" + currentLanguage);

            });

        languageToggle.textContent =
            currentLanguage === "en" ? "தமிழ்" : "English";

        document.documentElement.lang = currentLanguage;

    });

}


/* ==========================================
   4. BACK TO TOP BUTTON
========================================== */

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function () {

        backToTop.style.display =
            window.scrollY > 300 ? "block" : "none";

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* ==========================================
   5. EMAILJS INITIALIZATION
========================================== */

// Replace with your actual EmailJS Public Key

const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";

const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";


if (typeof emailjs !== "undefined") {

    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });

} else {

    console.error("EmailJS library is not loaded.");

}


/* ==========================================
   6. CONTACT FORM EMAIL SYSTEM
========================================== */

const contactForm = document.getElementById("contactForm");

const contactStatus = document.getElementById("contactStatus");


if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (typeof emailjs === "undefined") {

            if (contactStatus) {
                contactStatus.textContent =
                    "Email service is unavailable. Please try again later.";
                contactStatus.style.color = "red";
            }

            return;
        }

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const subject = document.getElementById("subject");
        const message = document.getElementById("message");

        if (!name || !email || !subject || !message) {
            console.error("Contact form fields are missing.");
            return;
        }

        const sendButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const originalButtonText = sendButton
            ? sendButton.textContent
            : "Send Message →";

        if (sendButton) {
            sendButton.disabled = true;
            sendButton.textContent = "Sending...";
        }

        if (contactStatus) {
            contactStatus.textContent = "Sending your message...";
            contactStatus.style.color = "#c58b36";
        }

        const templateParams = {

            from_name: name.value.trim(),

            from_email: email.value.trim(),

            subject: subject.value.trim(),

            message: message.value.trim(),

            to_email: "rusni200523@gmail.com"

        };

        try {

            if (
                EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY" ||
                EMAILJS_SERVICE_ID === "YOUR_SERVICE_ID" ||
                EMAILJS_TEMPLATE_ID === "YOUR_TEMPLATE_ID"
            ) {
                throw new Error(
                    "Please configure your EmailJS Public Key, Service ID and Template ID."
                );
            }

            const response = await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                templateParams
            );

            console.log("Email successfully sent:", response);

            if (contactStatus) {

                contactStatus.textContent =
                    "Thank you! Your message has been sent successfully.";

                contactStatus.style.color = "green";

            }

            contactForm.reset();

        }

        catch (error) {

            console.error("EMAILJS ERROR:", error);

            if (contactStatus) {

                contactStatus.textContent =
                    "Unable to send message. " +
                    (error.text || error.message || "Please try again.");

                contactStatus.style.color = "red";

            }

        }

        finally {

            if (sendButton) {

                sendButton.disabled = false;

                sendButton.textContent = originalButtonText;

            }

        }

    });

}


/* ==========================================
   7. CLOSE MOBILE MENU ON OUTSIDE CLICK
========================================== */

document.addEventListener("click", function (event) {

    if (!menuToggle || !navigation) return;

    const clickedInside =
        navigation.contains(event.target) ||
        menuToggle.contains(event.target);

    if (!clickedInside) {

        navigation.classList.remove("active");

        menuToggle.textContent = "☰";

    }

});


/* ==========================================
   8. SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* ==========================================
   END OF R STAR AI SOLUTION JAVASCRIPT
========================================== */
