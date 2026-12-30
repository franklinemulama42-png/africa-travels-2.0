
/* =========================================
   AFRICA TRAVELS
   INTERACTIVE WEBSITE SYSTEM
========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", function () {

    // ELEMENTS

    const splashScreen = document.getElementById("splash-screen");

    const mobileMenuButton = document.getElementById("mobile-menu-button");
    const mobileNavigation = document.getElementById("mobile-navigation");
    const menuOverlay = document.getElementById("menu-overlay");
    const menuCloseButton = document.getElementById("menu-close-button");

    const drawerOverlay = document.getElementById("drawer-overlay");
    const sideDrawer = document.getElementById("side-drawer");
    const drawerCloseButton = document.getElementById("drawer-close-button");
    const drawerContent = document.getElementById("drawer-content");

    const tripSearchForm = document.getElementById("trip-search-form");
    const searchFeedback = document.getElementById("search-feedback");

    // SPLASH SCREEN

    function hideSplashScreen() {
        if (splashScreen) {
            splashScreen.classList.add("hidden");
        }
    }

    window.addEventListener("load", hideSplashScreen);

    // Fallback in case the page load event has already happened.
    window.setTimeout(hideSplashScreen, 3500);


    // MOBILE NAVIGATION

    function openMobileMenu() {
        if (!mobileNavigation || !menuOverlay) return;

        mobileNavigation.classList.add("active");
        menuOverlay.classList.add("active");
        document.body.classList.add("menu-open");

        if (mobileMenuButton) {
            mobileMenuButton.classList.add("active");
            mobileMenuButton.setAttribute("aria-expanded", "true");
        }

        mobileNavigation.setAttribute("aria-hidden", "false");
    }

    function closeMobileMenu() {
        if (!mobileNavigation || !menuOverlay) return;

        mobileNavigation.classList.remove("active");
        menuOverlay.classList.remove("active");
        document.body.classList.remove("menu-open");

        if (mobileMenuButton) {
            mobileMenuButton.classList.remove("active");
            mobileMenuButton.setAttribute("aria-expanded", "false");
        }

        mobileNavigation.setAttribute("aria-hidden", "true");
    }

    if (mobileMenuButton) {
        mobileMenuButton.addEventListener("click", function () {
            const isOpen = mobileNavigation &&
                mobileNavigation.classList.contains("active");

            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });
    }

    if (menuCloseButton) {
        menuCloseButton.addEventListener("click", closeMobileMenu);
    }

    if (menuOverlay) {
        menuOverlay.addEventListener("click", closeMobileMenu);
    }

    if (mobileNavigation) {
        mobileNavigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMobileMenu);
        });
    }


    // GENERAL SIDE DRAWER

    function openDrawer(title, message, contentHTML) {
        if (!sideDrawer || !drawerOverlay || !drawerContent) return;

        drawerContent.replaceChildren();

        const heading = document.createElement("h2");
        heading.textContent = title;

        const description = document.createElement("p");
        description.textContent = message;

        drawerContent.appendChild(heading);
        drawerContent.appendChild(description);

        if (contentHTML) {
            const contentContainer = document.createElement("div");
            contentContainer.innerHTML = contentHTML;
            drawerContent.appendChild(contentContainer);
        }

        sideDrawer.classList.add("active");
        drawerOverlay.classList.add("active");
        document.body.classList.add("drawer-open");

        sideDrawer.setAttribute("aria-hidden", "false");
    }

    function closeDrawer() {
        if (!sideDrawer || !drawerOverlay) return;

        sideDrawer.classList.remove("active");
        drawerOverlay.classList.remove("active");
        document.body.classList.remove("drawer-open");

        sideDrawer.setAttribute("aria-hidden", "true");
    }

    if (drawerCloseButton) {
        drawerCloseButton.addEventListener("click", closeDrawer);
    }

    if (drawerOverlay) {
        drawerOverlay.addEventListener("click", closeDrawer);
    }


    // BOOKING PANEL

    function openBookingPanel(selectedTrip) {
        closeMobileMenu();

        const tripValue = selectedTrip || "";

        const bookingHTML = `
            <form id="drawer-booking-form" class="drawer-form">

                <label for="drawer-destination">Destination</label>
                <input
                    type="text"
                    id="drawer-destination"
                    name="destination"
                    placeholder="Where would you like to go?"
                    value="${escapeAttribute(tripValue)}"
                    required
                >

                <label for="drawer-travel-date">Travel date</label>
                <input
                    type="date"
                    id="drawer-travel-date"
                    name="travelDate"
                    required
                >

                <label for="drawer-travellers">Number of travellers</label>
                <select id="drawer-travellers" name="travellers" required>
                    <option value="1">1 traveller</option>
                    <option value="2">2 travellers</option>
                    <option value="3">3 travellers</option>
                    <option value="4">4 travellers</option>
                    <option value="5">5 travellers</option>
                    <option value="6">6 travellers</option>
                    <option value="7">7 travellers</option>
                    <option value="8">8 travellers</option>
                </select>

                <button type="submit" class="primary-button">
                    Continue
                </button>

                <p id="drawer-booking-feedback" role="status"></p>

            </form>
        `;

        openDrawer(
            "Plan Your Trip",
            "Enter your travel details to begin planning your journey.",
            bookingHTML
        );

        const dateInput = document.getElementById("drawer-travel-date");

        if (dateInput) {
            dateInput.min = getToday();
        }

        const bookingForm = document.getElementById("drawer-booking-form");

        if (bookingForm) {
            bookingForm.addEventListener("submit", function (event) {
                event.preventDefault();

                const destination = document
                    .getElementById("drawer-destination").value.trim();

                const travelDate = document
                    .getElementById("drawer-travel-date").value;

                const travellers = document
                    .getElementById("drawer-travellers").value;

                const feedback = document
                    .getElementById("drawer-booking-feedback");

                if (!destination || !travelDate || !travellers) {
                    feedback.textContent =
                        "Please complete all booking details.";
                    return;
                }

                if (travelDate < getToday()) {
                    feedback.textContent =
                        "Please select a future travel date.";
                    return;
                }

                feedback.textContent =
                    "Your trip details have been entered. Live booking and payment services will be connected when the secure booking system is implemented.";
            });
        }
    }


    // SIGN-IN PANEL

    function openSignInPanel() {
        closeMobileMenu();

        const signInHTML = `
            <form id="demo-signin-form" class="drawer-form">

                <label for="signin-email">Email address</label>
                <input
                    type="email"
                    id="signin-email"
                    placeholder="Enter your email"
                    required
                >

                <label for="signin-password">Password</label>
                <input
                    type="password"
                    id="signin-password"
                    placeholder="Enter your password"
                    required
                >

                <button type="submit" class="primary-button">
                    Sign In
                </button>

                <p id="signin-feedback" role="status"></p>

            </form>
        `;

        openDrawer(
            "Welcome Back",
            "Customer accounts will be activated when the secure account system is connected.",
            signInHTML
        );

        const signInForm = document.getElementById("demo-signin-form");

        if (signInForm) {
            signInForm.addEventListener("submit", function (event) {
                event.preventDefault();

                document.getElementById("signin-feedback").textContent =
                    "This is a demonstration form. Secure sign-in is not connected yet.";
            });
        }
    }


    // DATE HELPER

    function getToday() {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    // ATTRIBUTE ESCAPING

    function escapeAttribute(value) {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/"/g, "&quot;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/'/g, "&#39;");
    }


    // BOOKING BUTTONS

    const bookingButtons = [
        "header-book-button",
        "hero-book-button",
        "mobile-book-button"
    ];

    bookingButtons.forEach(function (id) {
        const button = document.getElementById(id);

        if (button) {
            button.addEventListener("click", function () {
                openBookingPanel("");
            });
        }
    });


    // SIGN-IN BUTTONS

    const signInButtons = [
        "sign-in-button",
        "mobile-sign-in-button"
    ];

    signInButtons.forEach(function (id) {
        const button = document.getElementById(id);

        if (button) {
            button.addEventListener("click", openSignInPanel);
        }
    });


    // FEATURED TRIP BUTTONS

    document.querySelectorAll("[data-trip]").forEach(function (button) {
        button.addEventListener("click", function () {
            const tripName = button.getAttribute("data-trip");
            openBookingPanel(tripName);
        });
    });


    // TRIP SEARCH FORM

    if (tripSearchForm) {
        const dateInput = document.getElementById("travel-date");

        if (dateInput) {
            dateInput.min = getToday();
        }

        tripSearchForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const destination = document
                .getElementById("destination").value.trim();

            const travelDate = dateInput ? dateInput.value : "";

            const travellers = document
                .getElementById("traveller-count").value;

            if (!destination || !travelDate || !travellers) {
                if (searchFeedback) {
                    searchFeedback.textContent =
                        "Please complete all search details.";
                }
                return;
            }

            if (travelDate < getToday()) {
                if (searchFeedback) {
                    searchFeedback.textContent =
                        "Please select a future travel date.";
                }
                return;
            }

            if (searchFeedback) {
                searchFeedback.textContent =
                    "Your search details are ready. Live trip availability will be connected when the booking system is implemented.";
            }
        });
    }


    // REFERRAL INFORMATION

    const referralButton = document.getElementById("referral-button");

    if (referralButton) {
        referralButton.addEventListener("click", function () {
            openDrawer(
                "Travel Rewards",
                "We are preparing a referral programme for Africa Travels.",
                `
                    <div class="referral-information">
                        <h3>Share the Journey</h3>
                        <p>
                            Invite friends and family to discover new
                            destinations with Africa Travels.
                        </p>
                        <p>
                            Referral registration and rewards will be
                            activated when the customer account system
                            is implemented.
                        </p>
                    </div>
                `
            );
        });
    }


    // KEYBOARD AND SCREEN SIZE CONTROLS

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMobileMenu();
            closeDrawer();
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 760) {
            closeMobileMenu();
        }
    });


    // CURRENT YEAR

    const yearElements = document.querySelectorAll("[data-current-year]");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });


    // INITIAL ACCESSIBILITY STATE

    if (mobileNavigation) {
        mobileNavigation.setAttribute("aria-hidden", "true");
    }

    if (sideDrawer) {
        sideDrawer.setAttribute("aria-hidden", "true");
    }

    if (mobileMenuButton) {
        mobileMenuButton.setAttribute("aria-expanded", "false");
    }

});
