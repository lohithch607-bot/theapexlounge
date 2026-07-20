// Initialize Feather Icons
feather.replace();

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const mobileNav = document.getElementById('mobile-nav');

function toggleMobileMenu() {
    mobileNav.classList.toggle('active');
}

// Scroll Reveal Animation (Intersection Observer)
const revealElements = document.querySelectorAll('.fade-in');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Stop observing once revealed
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Modal Logic
const modal = document.getElementById('booking-modal');
const bookingForm = document.getElementById('booking-form');
const formSuccess = document.getElementById('form-success');

function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
    // Reset form state if reopened
    bookingForm.classList.remove('hidden');
    formSuccess.classList.add('hidden');
    bookingForm.reset();
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

function closeModalOnOutsideClick(event) {
    if (event.target === modal) {
        closeModal();
    }
}

// Form Submission Simulation
function submitForm(event) {
    event.preventDefault();
    
    // Simulate API call or form processing delay
    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerText;
    submitBtn.innerText = 'PROCESSING...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        bookingForm.classList.add('hidden');
        formSuccess.classList.remove('hidden');
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
    }, 1500);
}
