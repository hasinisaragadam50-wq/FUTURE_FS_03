document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('bookingForm');

    // Smooth Scroll for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Form Validation and Submission
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const service = document.getElementById('service-select').value;

        if (name.length < 3) {
            alert("Please enter a valid name.");
            return;
        }

        // Simulating an API call or email send
        console.log("Form Submitted:", { name, email, service });
        
        alert(`Thank you, ${name}! We have received your request for ${service || 'a consultation'} and will contact you shortly.`);
        
        bookingForm.reset();
    });

    // Simple Navbar Background Change on Scroll
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            nav.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
        } else {
            nav.style.boxShadow = "none";
        }
    });
});