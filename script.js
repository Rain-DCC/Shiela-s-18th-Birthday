// Mobile Menu Toggle (for debut page compatibility)
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission handling (for debut page compatibility)
const registrationForm = document.getElementById('registrationForm');

if (registrationForm) {
    registrationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            organization: document.getElementById('organization').value,
            ticket: document.getElementById('ticket').value
        };
        
        // Validate form
        if (!formData.name || !formData.email || !formData.ticket) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Log form data (in a real application, this would be sent to a server)
        console.log('Registration submitted:', formData);
        
        // Show success message
        alert('Thank you for registering! We will send confirmation details to your email.');
        
        // Reset form
        registrationForm.reset();
    });
}

// Debut page specific functions
function acceptInvitation(){
    const opening = document.getElementById("opening");
    const website = document.getElementById("website");
    const music = document.getElementById("bgMusic");

    if (opening && website) {
        opening.style.opacity = "0";

        setTimeout(() => {
            opening.style.display = "none";
            website.style.display = "block";
            window.scrollTo(0, 0);
            startPetals();

            const musicControl = document.getElementById("musicControl");
            // Only show music control if audio element exists
            if (music) {
                if (musicControl) {
                    musicControl.style.display = "block";
                }
                music.play().then(() => {
                    const musicButton = document.getElementById("musicButton");
                    if (musicButton) {
                        musicButton.innerText = "♫ PAUSE MUSIC";
                    }
                }).catch(() => {
                    const musicButton = document.getElementById("musicButton");
                    if (musicButton) {
                        musicButton.innerText = "♫ PLAY MUSIC";
                    }
                });
            }
        }, 800);
    }
}

function declineInvitation(){
    const rsvpButtons = document.querySelector(".rsvp-buttons");
    const noMessage = document.getElementById("noMessage");
    
    if (rsvpButtons) {
        rsvpButtons.style.display = "none";
    }
    if (noMessage) {
        noMessage.style.display = "block";
    }
}

function toggleMusic(){
    const music = document.getElementById("bgMusic");
    const button = document.getElementById("musicButton");

    if (music && button) {
        if (music.paused) {
            music.play();
            button.innerText = "♫ PAUSE MUSIC";
        } else {
            music.pause();
            button.innerText = "♫ PLAY MUSIC";
        }
    } else if (button) {
        // Handle case when music is not available
        button.innerText = "♫ NO MUSIC";
    }
}

const debutDate = new Date("September 5, 2026 17:00:00").getTime();

function updateCountdown(){
    const distance = debutDate - new Date().getTime();

    if (distance <= 0) {
        ["days", "hours", "minutes", "seconds"].forEach(id => {
            const element = document.getElementById(id);
            if (element) element.innerText = "00";
        });
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (daysElement) daysElement.innerText = String(days).padStart(2, "0");
    if (hoursElement) hoursElement.innerText = String(hours).padStart(2, "0");
    if (minutesElement) minutesElement.innerText = String(minutes).padStart(2, "0");
    if (secondsElement) secondsElement.innerText = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

function createPetal(){
    const petal = document.createElement("div");
    petal.className = "petal";
    const symbols = ["🌸", "♡", "✿", "❀"];
    petal.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = 10 + Math.random() * 15 + "px";
    petal.style.animationDuration = 5 + Math.random() * 7 + "s";
    document.body.appendChild(petal);
    setTimeout(() => petal.remove(), 12000);
}

function startPetals(){
    if (window.petalsStarted) return;
    window.petalsStarted = true;
    setInterval(createPetal, 700);
}

const guests = {
    roses: [
        "Lynan Diacamos", "Roniel Espere", "Jm Cullamar", "Leslie Balbuena",
        "Carl Justine Palmagil", "Janderek Villabas", "Jhon Ivan Modin", "Warren Jay Canque",
        "Joseph Reville", "Aquillis Fuertes", "Alexander Fuertes", "Jeryson Del Pilar Gilbero",
        "Asher Jake Sinalan", "Darryl Sinalan", "Alvin Sinalan", "Stephen Apostol",
        "Avery Zaiden Cullamar", "Rolando Apostol"
    ],
    candles: [
        "Dorina Gocotano", "Aliyah Nicollete Tan", "Mariel Montecalvo", "Jennel Zafra",
        "Angel Manlangit", "Rona Pabillon", "Princess Lian Aliocod", "Bella Glediona Morales",
        "Fel Marie Patoc", "Kynah Capin", "Mary Joy Tariao", "Herschel Calixtro",
        "Cyline Magno", "Ashley Mangco", "Ashley Sinalan", "Carmina Cervantes Tongkaling",
        "Rosita Sinalan", "Roselyn Apostol"
    ],
    treasures: [
        "Mariel Montecalvo", "Angel Manlangit", "Dorina Gocotano", "Lynan Diacamos",
        "Jennel Zafra", "Crissa Apostol", "Aliyah Nicollete Tan", "Bella Glediona Morales",
        "Rona Pabillon", "Jan Marvin Montecalvo", "Charlene Cabillo", "Maricel Fuertes",
        "Marbie Joy Montecalvo", "Mylene Diacamos", "Mary Jean Tan", "Jerusah Milloren Sinalan",
        "Carmina Cervantes Tongkaling", "Jusper John Tongkaling"
    ],
    bills: [
        "Dhalia Gocotano", "Windelyn Vergara", "Maruel Suertigosa",
        "Roger Espere", "Darlyn Sinalan", "Jeryson Del Pilar Gilbero",
        "Rosila Sinalan Cervantes", "Ronald Gilbero Aviles", "Rowena Suertigosa"
    ]
};

function createGuestButtons(elementID, category, icon, title){
    const container = document.getElementById(elementID);
    if (!container) return;
    
    guests[category].forEach((name, index) => {
        const button = document.createElement("button");
        button.className = "name-button";
        button.innerHTML = (index + 1) + ". " + name;
        button.onclick = () => openModal(icon, title, name);
        container.appendChild(button);
    });
}

// Initialize guest buttons when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    createGuestButtons("roses", "roses", "🌹", "18 Roses");
    createGuestButtons("candles", "candles", "🕯️", "18 Candles");
    createGuestButtons("treasures", "treasures", "🎁", "18 Treasures");
    createGuestButtons("bills", "bills", "💝", "18 Bills");
});

function openModal(icon, category, name){
    const modalIcon = document.getElementById("modalIcon");
    const modalCategory = document.getElementById("modalCategory");
    const modalName = document.getElementById("modalName");
    const modalMessage = document.getElementById("modalMessage");
    const modal = document.getElementById("modal");

    if (modalIcon) modalIcon.innerText = icon;
    if (modalCategory) modalCategory.innerText = category;
    if (modalName) modalName.innerText = name;
    if (modalMessage) {
        modalMessage.innerText = "Thank you for being part of Shiela's special celebration.";
    }
    if (modal) modal.classList.add("active");
}

function closeModal(event){
    if (!event || event.target.id === "modal") {
        const modal = document.getElementById("modal");
        if (modal) modal.classList.remove("active");
    }
}