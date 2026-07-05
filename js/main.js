// Zoom Image
const gameImage = document.querySelectorAll('.game-card img');

gameImage.forEach((img) => {
    img.addEventListener('mouseover', () => {
        img.style.transform = 'scale(1.08)';
        img.style.transition = 'transform 0.3s ease';
    });

    img.addEventListener('mouseout', () =>{
        img.style.transform = 'scale(1)';
    });
});


// Contact form validation
const contactForm = document.getElementById('contact-form');
if(contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        if(name === ''){
            alert('Please enter your name');
            return;
        }
        if(email === ''){
            alert('Please enter your email');
            return;
        }
        if(!email.includes('@')){
            alert('Please enter a valid email address');
            return;
        }
        if(message === ''){
            alert('Please enter a message');
            return;
        }
        alert('Message sent!');
        document.getElementById('contact-form').reset();
    });
}


// Dark/Light mode toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    if(document.body.classList.contains('light-mode')){
        themeToggle.textContent = 'Dark Mode';
    } else {
        themeToggle.textContent = 'Light Mode';
    }
});