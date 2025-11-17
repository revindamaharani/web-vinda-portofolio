// script.js
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("nav a");

  links.forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault(); // hentikan default link
      const href = this.href;

      document.body.classList.add("slide-out"); // tambahkan kelas animasi

      setTimeout(() => {
        window.location = href; // pindah halaman setelah animasi
      }, 500); // sama dengan durasi CSS
    });
  });
});
