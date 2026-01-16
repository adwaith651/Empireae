// scroll reveal
const cards = document.querySelectorAll('.service-card');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }
    });
},{threshold:0.2});

cards.forEach(card => observer.observe(card));
/* SCROLL REVEAL */
const reveals = document.querySelectorAll('.reveal');
window.addEventListener('scroll', () => {
    const trigger = window.innerHeight * 0.9;
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if(top < trigger){
            el.classList.add('active');
        }
    });
});

/* LAZY LOAD IMAGES */
const images = document.querySelectorAll('img[data-src]');

const imgObserver = new IntersectionObserver((entries, observer)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            const img = entry.target;
            img.src = img.dataset.src;
            img.onload = () => img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
},{rootMargin:"100px"});

images.forEach(img=>imgObserver.observe(img));