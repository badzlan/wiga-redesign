/* =======================================================================
  COPYRIGHT (c) 2025 - PANITIA DIES NATALIS 38 ITB WIDYA GAMA LUMAJANG
  Lomba Web Design & Development (SMARTVERSE 2025)
  
  ⚠️ PERINGATAN PENTING:
  DILARANG MENGHAPUS KOMENTAR INI.
  File ini adalah bagian dari Starter Pack resmi lomba.
=======================================================================
*/

// Starter JavaScript
console.log("Project berhasil dimuat!");

// Contoh seleksi elemen menggunakan prefix class wajib
const pageTitle = document.querySelector(".wg38_page_title");

if (pageTitle) {
   console.log("Judul halaman ini adalah: " + pageTitle.innerText);
}

// Silakan tambahkan logika interaktifitas di bawah ini

document.addEventListener("DOMContentLoaded", () => {
   lucide.createIcons();

   const wg38_mobileToggleBtn = document.getElementById("wg38_mobile_toggle_btn");
   const wg38_mobileMenu = document.getElementById("wg38_mobile_menu_content");
   const wg38_toggleIcon = wg38_mobileToggleBtn.querySelector("i");

   if (wg38_mobileToggleBtn && wg38_mobileMenu) {
      wg38_mobileToggleBtn.addEventListener("click", () => {
         const wg38_isOpen = wg38_mobileMenu.classList.contains("wg38_open");

         if (wg38_isOpen) {
            wg38_mobileMenu.classList.remove("wg38_open");
            wg38_toggleIcon.setAttribute("data-lucide", "menu");
         } else {
            wg38_mobileMenu.classList.add("wg38_open");
            wg38_toggleIcon.setAttribute("data-lucide", "x");
         }

         lucide.createIcons();
      });
   }

   const wg38_header = document.getElementById("wg38_main_header");
   window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
         wg38_header.style.boxShadow = "0 4px 6px -1px rgb(0 0 0 / 0.1)";
      } else {
         wg38_header.style.boxShadow = "none";
      }
   });
});
