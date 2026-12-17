// MOBILE MENU

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");
const navLinks = navigation.querySelectorAll("a");

menuButton.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("open");

    menuButton.textContent = isOpen ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );
});

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {

        navigation.classList.remove("open");

        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open menu");

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});


// LIGHT AND DARK THEME

const themeButton = document.getElementById("themeButton");

function updateThemeButton() {
    const isDark = document.body.classList.contains("dark");

    themeButton.textContent = isDark ? "☀" : "☾";

    themeButton.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
    );
}

try {
    if (localStorage.getItem("breedTheme") === "dark") {
        document.body.classList.add("dark");
    }
} catch (error) {
    console.log("Theme storage is unavailable");
}

updateThemeButton();

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    const theme = document.body.classList.contains("dark")
        ? "dark"
        : "light";

    try {
        localStorage.setItem("breedTheme", theme);
    } catch (error) {
        console.log("Theme could not be saved");
    }

    updateThemeButton();
});


// READ MORE

const aboutButton = document.getElementById("aboutButton");
const moreAbout = document.getElementById("moreAbout");

aboutButton.addEventListener("click", function () {

    moreAbout.hidden = !moreAbout.hidden;

    aboutButton.textContent = moreAbout.hidden
        ? "Read more"
        : "Read less";

    aboutButton.setAttribute(
        "aria-expanded",
        String(!moreAbout.hidden)
    );
});


// ANIMATED COUNTERS

const counters = document.querySelectorAll(".counter");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function animateCounter(counter) {

    const target = Number(counter.dataset.target);
    const suffix = counter.dataset.suffix;

    if (reducedMotion) {
        counter.textContent = target + suffix;
        return;
    }

    const duration = 1200;
    const startTime = performance.now();

    function update(currentTime) {

        const progress = Math.min(
            (currentTime - startTime) / duration,
            1
        );

        const value = Math.floor(progress * target);

        counter.textContent = value + suffix;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(
    function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.4
    }
);

counters.forEach(function (counter) {
    counterObserver.observe(counter);
});


// MODAL WINDOW

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalImage = document.getElementById("modalImage");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");

modal.setAttribute("aria-labelledby", "modalTitle");

function openModal(title, text, image) {

    modalTitle.textContent = title;
    modalText.textContent = text;

    if (image) {
        modalImage.src = image;
        modalImage.alt = title;
        modalImage.hidden = false;
    } else {
        modalImage.hidden = true;
        modalImage.removeAttribute("src");
    }

    modal.showModal();

    document.body.style.overflow = "hidden";
}

closeModal.addEventListener("click", function () {
    modal.close();
});

modal.addEventListener("close", function () {
    document.body.style.overflow = "";
});

modal.addEventListener("click", function (event) {

    if (event.target === modal) {

        const rect = modal.getBoundingClientRect();

        const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (outside) {
            modal.close();
        }
    }

});


// SERVICE DETAILS

const serviceDetails = [

    {
        title: "Web Development",
        text: "Development of modern websites using HTML5, CSS3 and JavaScript. Includes responsive layouts, interactive elements and browser compatibility."
    },

    {
        title: "UX/UI Design",
        text: "Creation of attractive and user-friendly interfaces. Includes website prototypes, colour palettes, typography and navigation design."
    },

    {
        title: "WP Developing",
        text: "Development of flexible WordPress websites with convenient content management, responsive layouts and customizable pages."
    }

];

document.querySelectorAll(".learn-more").forEach(function (button) {

    button.addEventListener("click", function () {

        const index = Number(button.dataset.service);
        const service = serviceDetails[index];

        openModal(service.title, service.text);

    });

});


// TESTIMONIAL SLIDER

const reviews = [

    {
        name: "Roser Henrique",
        role: "Project Manager, Apple",
        text: "Working with Jo was a pleasure. The attention to detail and creative approach made our project stand out.",
        stars: 5
    },

    {
        name: "Anna Wilson",
        role: "Marketing Director",
        text: "Excellent communication and a beautiful final result. The website looks great on both computers and mobile devices.",
        stars: 5
    },

    {
        name: "David Brown",
        role: "Creative Manager",
        text: "A professional approach to design. The project was completed successfully with a modern and convenient interface.",
        stars: 4
    }

];

let currentReview = 0;

function showReview() {

    const review = reviews[currentReview];

    document.getElementById("clientName").textContent =
        review.name;

    document.getElementById("clientRole").textContent =
        review.role;

    document.getElementById("clientReview").textContent =
        review.text;

    const stars = document.getElementById("clientStars");

    stars.textContent =
        "★".repeat(review.stars) +
        "☆".repeat(5 - review.stars);

    stars.setAttribute(
        "aria-label",
        review.stars + " out of 5 stars"
    );

    document.getElementById("reviewNumber").textContent =
        (currentReview + 1) + " / " + reviews.length;
}

document.getElementById("nextReview")
    .addEventListener("click", function () {

        currentReview = (currentReview + 1) % reviews.length;

        showReview();

    });

document.getElementById("prevReview")
    .addEventListener("click", function () {

        currentReview =
            (currentReview - 1 + reviews.length) % reviews.length;

        showReview();

    });


// PORTFOLIO FILTERING

const filterButtons = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
const projectCount = document.getElementById("projectCount");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (item) {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        const selectedCategory = button.dataset.filter;

        let visibleProjects = 0;

        projects.forEach(function (project) {

            const categories =
                project.dataset.category.split(" ");

            const visible =
                selectedCategory === "all" ||
                categories.includes(selectedCategory);

            project.hidden = !visible;

            if (visible) {
                visibleProjects++;
            }

        });

        projectCount.textContent =
            visibleProjects +
            (visibleProjects === 1 ? " project" : " projects");

    });

});

filterButtons.forEach(function (button) {
    button.setAttribute(
        "aria-pressed",
        String(button.classList.contains("active"))
    );
});


// PORTFOLIO IMAGE PREVIEW

projects.forEach(function (project) {

    project.addEventListener("click", function () {

        const image = project.querySelector("img");
        const title = project.querySelector("span").textContent;

        openModal(
            title,
            "Creative portfolio project — Breed Design.",
            image.src
        );

    });

});


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const nameInput = document.getElementById("name");
const messageInput = document.getElementById("message");

nameInput.addEventListener("input", function () {

    if (nameInput.value.trim().length < 2) {
        nameInput.setCustomValidity(
            "Please enter at least two characters."
        );
    } else {
        nameInput.setCustomValidity("");
    }

});

messageInput.addEventListener("input", function () {

    if (messageInput.value.trim().length < 10) {
        messageInput.setCustomValidity(
            "Please enter at least ten characters."
        );
    } else {
        messageInput.setCustomValidity("");
    }

});

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!contactForm.reportValidity()) {
        return;
    }

    const name = nameInput.value.trim();

    formStatus.textContent =
        "Thank you, " + name +
        "! Your form has been successfully validated. Demo mode: no message was sent.";

    contactForm.reset();

});


// BACK TO TOP AND ACTIVE NAVIGATION

const backToTop = document.getElementById("backToTop");
const sections = document.querySelectorAll("main section[id]");

function updateScroll() {

    backToTop.hidden = window.scrollY < 400;

    let activeSection = "home";

    sections.forEach(function (section) {

        if (section.getBoundingClientRect().top <= 160) {
            activeSection = section.id;
        }

    });

    navLinks.forEach(function (link) {

        const isActive =
            link.getAttribute("href") === "#" + activeSection;

        link.classList.toggle("active", isActive);

    });

}

window.addEventListener("scroll", updateScroll, {
    passive: true
});

updateScroll();

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
    });

});


// ANIMATION ON SCROLL

const revealElements = document.querySelectorAll(".reveal");

if (!reducedMotion) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.remove("waiting");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.08
        }
    );

    revealElements.forEach(function (element) {

        element.classList.add("waiting");

        revealObserver.observe(element);

    });

}