/*const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.navbar-menu');

navbarToggle.addEventListener('click', () => {
    navbarToggle.classList.toggle('active');
    navbarMenu.classList.toggle('active');
});*/

let navbarClose = document.querySelector('.navbar-toggle');
let NavbarMenu = document.querySelector('.navbar-menu');

navbarClose.addEventListener('click',() =>{
    navbarClose.classList.toggle('active');
    NavbarMenu.classList.toggle('active');
});
