function toggleMenu() {
    const nav = document.querySelector('.nav-links');
    nav.classList.toggle('active');
    if(nav.style.display === "flex"){
        nav.style.display = "none";
    } else {
        nav.style.display = "flex";
    }
}
