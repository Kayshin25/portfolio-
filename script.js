/**
 * ==========================================
 * KYFORMATION PORTFOLIO CENTRAL ENGINE (script.js)
 * Features: SPA Router, Dynamic Component Loader, Dynamic Rendering, Lightbox
 * ==========================================
 */

// 1. Component Loader Logic (Navbar & Footer)
// Memuat template HTML modular secara dinamis dengan cadangan (fallback) string HTML lokal
// untuk memastikan web tetap berfungsi jika diakses lewat protokol file:// (bebas masalah CORS browser).
async function loadComponents() {
  const navbarFallback = `
    <header class="header">
      <div class="container header-container">
        <a href="#home" class="logo">
          Kyo<span>Form</span>
        </a>
        <nav class="nav-menu">
          <a href="#home" class="nav-link active" data-page="home"><i class="fa-solid fa-house"></i> Home</a>
          <a href="#about" class="nav-link" data-page="about"><i class="fa-solid fa-user"></i> About</a>
          <a href="#portfolio" class="nav-link" data-page="portfolio"><i class="fa-solid fa-briefcase"></i> Portfolio</a>

        </nav>
        <button class="mobile-nav-toggle" aria-label="Toggle Menu">
          <i class="fa-solid fa-bars"></i>
        </button>
      </div>
    </header>
    <div class="mobile-nav">
      <a href="#home" class="mobile-nav-link active" data-page="home"><i class="fa-solid fa-house"></i> Home</a>
      <a href="#about" class="mobile-nav-link" data-page="about"><i class="fa-solid fa-user"></i> About</a>
      <a href="#portfolio" class="mobile-nav-link" data-page="portfolio"><i class="fa-solid fa-briefcase"></i> Portfolio</a>

    </div>
  `;

  const footerFallback = `
    <footer class="footer">
      <div class="container footer-container">
        <div class="footer-left">
          <div class="logo-text">Kyo<span>Form</span></div>
          <p>Portofolio Pribadi &bull; Dark Purple Elegance</p>
        </div>
        <div class="footer-center">
          <p>&copy; 2026 KyoForm . Hak Cipta Dilindungi Undang-Undang.</p>
        </div>
    </footer>
  `;

  // Muat Navbar
  await loadSingleComponent('navbar-container', 'navbar.html', navbarFallback);
  // Muat Footer
  await loadSingleComponent('footer-container', 'footer.html', footerFallback);
}

async function loadSingleComponent(containerId, filepath, fallbackHtml) {
  const container = document.getElementById(containerId);
  if (!container) return;

  try {
    const response = await fetch(filepath);
    if (response.ok) {
      container.innerHTML = await response.text();
      return;
    }
  } catch (err) {
    console.warn(`Gagal memuat ${filepath} via fetch (CORS block pada file:// protocol). Menggunakan fallback internal.`, err);
  }

  // Fallback jika terjadi CORS error pada protokol file://
  container.innerHTML = fallbackHtml;
}

// 2. Initialize App
function initializeApp() {
  // Update badge status koneksi di footer ke Local Mode
  updateDatabaseBadge('local');

  // Render konten profil dinamis
  renderProfile();

  // Render awal data ke halaman
  renderProjects('all');

  // Menghilangkan Preloader setelah semua inisialisasi selesai (ada di js/animations.js)
  if (typeof hidePreloader === 'function') {
    hidePreloader();
  }
}

// 3. Update Database Status Badge
function updateDatabaseBadge(status) {
  const badge = document.getElementById('db-status-badge');
  if (!badge) return;
  const indicator = badge.querySelector('.status-indicator');
  const statusText = badge.querySelector('.status-text');

  if (status === 'local') {
    badge.className = 'db-badge connected';
    if (indicator) indicator.className = 'status-indicator green';
    if (statusText) statusText.innerText = 'Database: Local Active';
  }
}

// 4. SPA Router (Navigation Logic)
function handleRouting() {
  const hash = window.location.hash || '#home';
  const targetPage = hash.substring(1);
  
  const sections = document.querySelectorAll('.page-section');
  let pageExists = false;

  sections.forEach(section => {
    if (section.id === targetPage) {
      section.classList.add('active');
      pageExists = true;
    } else {
      section.classList.remove('active');
    }
  });

  // Jika hash halaman tidak dikenali, arahkan ke home
  if (!pageExists) {
    window.location.hash = '#home';
    return;
  }

  // Update kelas active di header link desktop & mobile drawer
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  navLinks.forEach(link => {
    const pageAttr = link.getAttribute('data-page');
    if (pageAttr === targetPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Smooth scroll ke atas halaman setiap kali navigasi berganti
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 5. Render Personal Profile Content
function renderProfile() {
  const profileCard = document.getElementById('about-profile-card');
  const detailsContainer = document.getElementById('about-details-container');
  const skillsGrid = document.getElementById('skills-grid');
  const timelineContainer = document.getElementById('timeline-container');

  if (typeof profileData === 'undefined') return;

  // Render Profile Card
  if (profileCard) {
    let avatarHTML = '';
    if (profileData.avatarUrl) {
      avatarHTML = `<img src="${profileData.avatarUrl}" alt="${profileData.name}" class="profile-avatar-img" style="border-radius: 50%; border: 2px solid var(--accent-primary); width:100%; height:100%; object-fit:cover;">`;
    } else {
      avatarHTML = `<div class="profile-avatar">${profileData.avatarInitials}</div>`;
    }

    profileCard.innerHTML = `
      <div class="profile-card-inner">
        <div class="profile-image-container">
          ${avatarHTML}
          <div class="profile-glow"></div>
        </div>
        <h3>${profileData.name}</h3>
        <p class="profile-title">${profileData.title}</p>
        
        <div class="profile-socials">
          ${profileData.socials.github ? `<a href="${profileData.socials.github}" target="_blank" class="social-icon" aria-label="Github"><i class="fa-brands fa-github"></i></a>` : ''}
          ${profileData.socials.linkedin ? `<a href="${profileData.socials.linkedin}" target="_blank" class="social-icon" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>` : ''}
          ${profileData.socials.instagram ? `<a href="${profileData.socials.instagram}" target="_blank" class="social-icon" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>` : ''}
          ${profileData.socials.email ? `<a href="${profileData.socials.email}" class="social-icon" aria-label="Email"><i class="fa-solid fa-envelope"></i></a>` : ''}
        </div>
        
        <button class="btn btn-primary btn-sm btn-download-cv"><i class="fa-solid fa-download"></i> Unduh CV</button>
      </div>
    `;
  }

  // Render About Details & Stats
  if (detailsContainer) {
    let statsHTML = '';
    profileData.stats.forEach(stat => {
      statsHTML += `
        <div class="stat-card">
          <div class="stat-num">${stat.num}</div>
          <div class="stat-label">${stat.label}</div>
        </div>
      `;
    });

    detailsContainer.innerHTML = `
      <h3 class="details-heading">${profileData.about.heading}</h3>
      <p class="details-text">${profileData.about.textParagraph1}</p>
      <p class="details-text">${profileData.about.textParagraph2}</p>
      
      <div class="stats-grid">
        ${statsHTML}
      </div>
    `;
  }

  // Render Skills Grid
  if (skillsGrid) {
    skillsGrid.innerHTML = '';
    profileData.skills.forEach(skill => {
      skillsGrid.innerHTML += `
        <div class="skill-card">
          <div class="skill-icon"><i class="${skill.icon}" style="color: ${skill.color};"></i></div>
          <div class="skill-info">
            <h4>${skill.name}</h4>
            <p>${skill.desc}</p>
          </div>
        </div>
      `;
    });
  }

  // Render Timeline
  if (timelineContainer) {
    timelineContainer.innerHTML = '';
    profileData.timeline.forEach(item => {
      timelineContainer.innerHTML += `
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="timeline-date">${item.date}</div>
          <div class="timeline-content">
            <h4>${item.title}</h4>
            <p class="timeline-org">${item.org}</p>
            <p>${item.desc}</p>
          </div>
        </div>
      `;
    });
  }
}

// 6. Render Projects Dynamic Grid with Filtering
function renderProjects(filterValue = 'all') {
  const grid = document.getElementById('portfolio-grid');
  if (!grid) return;
  grid.innerHTML = '';

  if (typeof projectsData === 'undefined') return;

  const filtered = filterValue === 'all' 
    ? projectsData 
    : projectsData.filter(proj => proj.category === filterValue);

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="loading-placeholder"><i class="fa-solid fa-folder-open"></i> Tidak ada proyek untuk kategori "${filterValue}".</div>`;
    return;
  }

  filtered.forEach(proj => {
    const card = document.createElement('div');
    card.className = 'project-card';
    
    let tagsHTML = '';
    const tags = Array.isArray(proj.tech_stack) 
      ? proj.tech_stack 
      : (proj.tech_stack ? proj.tech_stack.split(',') : []);

    tags.forEach(tag => {
      tagsHTML += `<span class="tag">${tag.trim()}</span>`;
    });

    const projectUrl = proj.project_url || '#';

    card.innerHTML = `
      <div class="project-image">
        <img src="${proj.image_url}" alt="${proj.title}" loading="lazy">
        <div class="project-overlay"></div>
      </div>
      <div class="project-content">
        <h3>${proj.title}</h3>
        <p>${proj.description}</p>
        <div class="project-tags">
          ${tagsHTML}
        </div>
        <div class="project-footer">
          <span class="tag" style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-light); color: var(--text-muted);">${proj.category || 'Web'}</span>
          <a href="${projectUrl}" target="_blank" class="project-link">
            Lihat Proyek <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}



// 9. Setup Filter Button Listeners
function setupFilterListeners() {
  const projSection = document.getElementById('portfolio');
  if (projSection) {
    const projBtns = projSection.querySelectorAll('.filter-btn');
    projBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        projSection.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterValue = btn.getAttribute('data-filter');
        renderProjects(filterValue);
      });
    });
  }


}

// 10. Event Listeners & Bootstrapping
window.addEventListener('hashchange', handleRouting);

document.addEventListener('DOMContentLoaded', async () => {
  // 1. Muat komponen HTML (Navbar & Footer) secara dinamis
  await loadComponents();

  // 2. Setup Mobile menu (setelah navbar termuat, ada di js/animations.js)
  if (typeof setupMobileMenu === 'function') {
    setupMobileMenu();
  }
  
  // 3. Setup Scroll Header (setelah header termuat, ada di js/animations.js)
  if (typeof setupHeaderScroll === 'function') {
    setupHeaderScroll();
  }
  
  // 4. Setup filters
  setupFilterListeners();

  // 5. Setup CV download (ada di js/animations.js)
  if (typeof setupCvDownload === 'function') {
    setupCvDownload();
  }
  
  // 6. Inisialisasi awal database & render data
  initializeApp();

  // 7. Jalankan routing untuk tab yang aktif
  handleRouting();
});
