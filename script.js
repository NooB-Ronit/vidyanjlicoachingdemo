const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

//json
let classData = {};

// Fetch JSON
fetch("classes.json")
    .then(res => res.json())
    .then(data => {
        classData = data;
    });

//menu toggle
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

//im student btn 
//const studentBtn = document.getElementById("studentBtn");
//studentBtn.addEventListener("click", () => {
//});

//slider banner
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let current = 0;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove("active");
        dots[i].classList.remove("active");
    });

    slides[index].classList.add("active");
    dots[index].classList.add("active");
}

// Next
nextBtn.addEventListener("click", () => {
    current = (current + 1) % slides.length;
    showSlide(current);
});

// Prev
prevBtn.addEventListener("click", () => {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
});

// Dot click
dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
        current = i;
        showSlide(current);
    });
});

// Auto slide
setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
}, 5000);

//slider view detail
let slidesData = {};

// Fetch slides JSON
fetch("slides.json")
  .then(res => res.json())
  .then(data => {
    slidesData = data;
  });

// Slider View Details button
document.querySelectorAll(".slide .hero-btn").forEach((btn, i) => {
    btn.addEventListener("click", () => {
        // Get slide title
        const slideTitle = btn.closest(".slide").querySelector("h1").innerText;
        const data = slidesData[slideTitle];

        if (!data) return;

        // Fill modal
        document.getElementById("modalTitle").innerText = slideTitle;
        document.getElementById("modalDesc").innerText = data.desc;
        document.getElementById("modalImage").src = data.image;

        // Subjects
        document.getElementById("modalSubjects").innerHTML =
            data.subjects.map(s => `<li>${s}</li>`).join("");

        // Features + batch info
        document.getElementById("modalFeatures").innerHTML =
            [
              `Duration: ${data.duration}`,
              `Mode: ${data.batchMode}`,
              ...data.features
            ].map(f => `<li>${f}</li>`).join("");

        // Teachers
        document.getElementById("modalTeachers").innerHTML =
            data.teachers.map(t => `
                <div>
                    <img src="${t.img}">
                    <p>${t.name}</p>
                    <small>${t.exp}</small>
                </div>
            `).join("");

        // WhatsApp
        const msg = `I'm interested in ${slideTitle} Batch`;
        document.getElementById("whatsappBtn").href =
            `https://wa.me/7026787326?text=${encodeURIComponent(msg)}`;

        // Show modal
        modal.classList.add("active");
    });
});


const modal = document.getElementById("classModal");
const closeModal = document.getElementById("closeModal");



// Open class modal
document.querySelectorAll(".class-card button").forEach(btn => {
    btn.addEventListener("click", (e) => {

        const className = e.target.parentElement.querySelector("h3").innerText;
        const data = classData[className];

        if (!data) return;

        document.getElementById("modalTitle").innerText = className;
        document.getElementById("modalDesc").innerText = data.desc;
        document.getElementById("modalImage").src = data.image;

        // Subjects
        document.getElementById("modalSubjects").innerHTML =
            data.subjects.map(s => `<li>${s}</li>`).join("");

        // Features
        document.getElementById("modalFeatures").innerHTML =
            data.features.map(f => `<li>${f}</li>`).join("");

        // Teachers
        document.getElementById("modalTeachers").innerHTML =
            data.teachers.map(t => `
                <div>
                    <img src="${t.img}">
                    <p>${t.name}</p>
                    <small>${t.exp}</small>
                </div>
            `).join("");

        // WhatsApp
        const msg = `I'm interested in ${className} Batch`;
        document.getElementById("whatsappBtn").href =
            `https://wa.me/7026787326?text=${encodeURIComponent(msg)}`;

        modal.classList.add("active");
    });
});

// Close
closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});

//nav scroll
document.querySelectorAll(".nav-item").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();

        const targetId = link.getAttribute("data-target");
        const section = document.getElementById(targetId);

        section.scrollIntoView({
            behavior: "smooth"
        });

        // close mobile menu if open
        navLinks.classList.remove("active");
    });
});

//active link on scroll
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-item");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("data-target") === currentSection) {
            link.classList.add("active");
        }
    });
});

//loacation icon
const locationBtn = document.getElementById("locationBtn");
const locationPopup = document.getElementById("locationPopup");
const closeLocation = document.getElementById("closeLocation");

locationBtn.addEventListener("click", (e) => {
    e.preventDefault();
    locationPopup.classList.toggle("active");
});

closeLocation.addEventListener("click", () => {
    locationPopup.classList.remove("active");
});

// close if clicked outside
document.addEventListener("click", (e) => {
    if (!locationPopup.contains(e.target) && !locationBtn.contains(e.target)) {
        locationPopup.classList.remove("active");
    }
});
