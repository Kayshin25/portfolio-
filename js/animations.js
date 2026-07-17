/**
 * ==========================================
 * KYFORMATION ANIMATIONS & INTERACTION LOGIC (js/animations.js)
 * Mengatur interaksi visual, status scroll navigasi,
 * panel menu mobile drawer, preloader, dan efek klik unduh CV.
 * ==========================================
 */

// 1. Preloader Fadeout
function hidePreloader() {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 600); // Durasi transisi di CSS (0.6s)
    }, 500); // Memberikan jeda visual pemuatan yang halus
  }
}

// 2. Header Shrink on Scroll
function setupHeaderScroll() {
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }
}

// 3. Mobile Navigation Drawer Controls
function setupMobileMenu() {
  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  
  if (!mobileToggle || !mobileNav) return;

  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const toggleIcon = mobileToggle.querySelector('i');

  mobileToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    if (mobileNav.classList.contains('open')) {
      toggleIcon.className = 'fa-solid fa-xmark';
    } else {
      toggleIcon.className = 'fa-solid fa-bars';
    }
  });

  // Tutup mobile drawer ketika salah satu link diklik
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      toggleIcon.className = 'fa-solid fa-bars';
    });
  });

  // Tutup drawer jika mengklik di luar area menu
  document.addEventListener('click', (event) => {
    if (!mobileNav.contains(event.target) && !mobileToggle.contains(event.target) && mobileNav.classList.contains('open')) {
      mobileNav.classList.remove('open');
      toggleIcon.className = 'fa-solid fa-bars';
    }
  });
}

// 4. CV Download Handler
function setupCvDownload() {
  const downloadBtn = document.querySelector('.btn-download-cv');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      // Cek apakah data profil memiliki cvUrl yang sah
      if (typeof profileData !== 'undefined' && profileData.cvUrl && profileData.cvUrl !== '#') {
        window.open(profileData.cvUrl, '_blank');
      } else {
        alert('Berkas CV belum diunggah! Anda dapat meletakkan file resume asli Anda di dalam folder "assets" dan mengubah cvUrl di file "js/data.js".');
      }
    });
  }
}
