const textElement = document.getElementById('dynamic-text');
const phrases = ["Mathematics Student", "Future AI Engineer", "Music Listener"];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 150;

function type() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        textElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 100;
    } else {
        textElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 200;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typeSpeed = 2000; // Jeda saat tulisan lengkap
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

// --- MOBILE MENU ---
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// --- SEND EMAIL ---
(function() {
    emailjs.init("NAvkhnsyveIEPNTSD"); 
})();

const contactForm = document.getElementById('contactForm');
const btnKirim = document.getElementById('btn-kirim');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    btnKirim.innerText = 'Sedang Mengirim...';
    btnKirim.disabled = true;
    emailjs.sendForm('service_2y9t7tk', 'template_c9asqal', this)
        .then(() => {
            btnKirim.innerText = 'Kirim Pesan';
            btnKirim.disabled = false;
            alert('Pesan sudah Terkirim!');
            contactForm.reset();
        }, (error) => {
            btnKirim.innerText = 'Kirim Pesan';
            btnKirim.disabled = false;
            alert('Gagal Terkirim: ' + JSON.stringify(error));
        });
});

// Start animation on load
document.addEventListener('DOMContentLoaded', () => {
    type();
});