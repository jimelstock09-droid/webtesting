// script.js

document.addEventListener('DOMContentLoaded', function() {

 // --- Hamburger Menu Toggle ---
 const hamburgerButton = document.querySelector('.hamburger-menu');
 const navMenu = document.querySelector('nav ul');

 if (hamburgerButton && navMenu) {
 hamburgerButton.addEventListener('click', () => {
 navMenu.classList.toggle('active');
 // Ubah ikon hamburger menjadi 'X' saat menu aktif
 const icon = hamburgerButton.querySelector('i');
 if (navMenu.classList.contains('active')) {
 icon.classList.remove('fa-bars');
 icon.classList.add('fa-times');
 } else {
 icon.classList.remove('fa-times');
 icon.classList.add('fa-bars');
 }
 });

 // Tutup menu jika mengklik link di dalamnya
 navMenu.querySelectorAll('a').forEach(link => {
 link.addEventListener('click', () => {
 navMenu.classList.remove('active');
 hamburgerButton.querySelector('i').classList.remove('fa-times');
 hamburgerButton.querySelector('i').classList.add('fa-bars');
 });
 });
 }

 // --- Smooth Scrolling untuk Link Internal ---
 document.querySelectorAll('a[href^="#"]').forEach(anchor => {
 anchor.addEventListener('click', function (e) {
 e.preventDefault();

 const targetId = this.getAttribute('href');
 const targetElement = document.querySelector(targetId);

 if (targetElement) {
 targetElement.scrollIntoView({
 behavior: 'smooth'
 });

 // Jika mengklik hamburger menu, tutup menu setelah scroll
 if (navMenu.classList.contains('active') && !this.closest('header .header-actions')) {
 navMenu.classList.remove('active');
 hamburgerButton.querySelector('i').classList.remove('fa-times');
 hamburgerButton.querySelector('i').classList.add('fa-bars');
 }
 }
 });
 });
 // --- Tombol Kembali ke Atas ---
 const backToTopButton = document.getElementById('backToTopBtn');

 if (backToTopButton) {
 window.onscroll = function() {scrollFunction()};

 function scrollFunction() {
 // Tampilkan tombol jika scroll lebih dari 300px dari atas

 
 if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
 backToTopButton.style.display = "flex"; // Gunakan flex agar ikon bisa ditengahkan
 } else {
 backToTopButton.style.display = "none";
 }
 }

 backToTopButton.addEventListener('click', () => {
 // Scroll ke paling atas dengan animasi smooth
 window.scrollTo({
 top: 0,
 behavior: 'smooth'
 });
 });
 }

 // --- Filter Game (Contoh Sederhana) ---
 const searchInput = document.getElementById('game-search');
 const genreSelect = document.getElementById('game-genre');
 const gameCards = document.querySelectorAll('.game-card.premium');

 if (searchInput && genreSelect && gameCards.length > 0) {
 function filterGames() {
 const searchTerm = searchInput.value.toLowerCase();
 const selectedGenre = genreSelect.value.toLowerCase();

 gameCards.forEach(card => {
 const gameTitle = card.querySelector('.game-title').textContent.toLowerCase();
 const gameGenre = card.getAttribute('data-genre').toLowerCase();

 const matchesSearch = gameTitle.includes(searchTerm);
 const matchesGenre = selectedGenre === '' || gameGenre === selectedGenre;

 if (matchesSearch && matchesGenre) {
 card.style.display = 'flex'; // Tampilkan kartu
 } else {
 card.style.display = 'none'; // Sembunyikan kartu
 }
 });
 }

 searchInput.addEventListener('input', filterGames);
 genreSelect.addEventListener('change', filterGames);
 }

 // --- Testimoni Slider (Contoh Dasar) ---
 // Anda bisa mengimplementasikan slider yang lebih canggih di sini jika diinginkan
 // const testimonials = document.querySelectorAll('.testimonial-item');
 // if (testimonials.length > 1) {
 //     // Logika slider ...
 // }

});
`