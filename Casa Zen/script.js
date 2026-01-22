document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelector('.carousel-slides');
    const dots = document.querySelectorAll('.dot');
    const prev = document.querySelector('.carousel-prev');
    const next = document.querySelector('.carousel-next');
    
    let current = 0;
    
    function showSlide(n) {
        current = (n + 4) % 4; // 4 slides
        slides.style.transform = `translateX(-${current * 100}%)`;
        dots.forEach(dot => dot.classList.remove('active'));
        dots[current].classList.add('active');
    }
    
    prev.addEventListener('click', () => showSlide(current - 1));
    next.addEventListener('click', () => showSlide(current + 1));
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showSlide(index));
    });
    
    // Auto play
    setInterval(() => showSlide(current + 1), 4000);
    

    
});
