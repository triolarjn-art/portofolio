/* ========== SHOW / HIDE MENU MOBILE ========== */
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

const navLinks = document.querySelectorAll('.nav__link');
navLinks.forEach(n => n.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
}));

/* ========== SCROLL REVEAL ========== */
function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
}
window.addEventListener('scroll', reveal);
reveal();

/* ========== ACTIVE LINK ON SCROLL ========== */
const sections = document.querySelectorAll('section[id]');
function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 100,
              sectionId = current.getAttribute('id');

        const link = document.querySelector('.nav__menu a[href*=' + sectionId + ']');
        if (link) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                link.classList.add('active-link');
            } else {
                link.classList.remove('active-link');
            }
        }
    });
}
window.addEventListener('scroll', scrollActive);

/* ========== PROJECT MODAL (POP-UP) ========== */
const projectsData = {
    "starlink-ap": {
        title: "Wired AP Expansion (Starlink + TP-Link)",
        img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=900&auto=format&fit=crop",
        desc: "Home Lab / Personal Infrastructure — Router Starlink utama berada di bagian depan rumah sehingga sinyal Wi-Fi melemah dan terputus saat melewati 2 tembok menuju ruang tamu dan kamar. Solusinya adalah menarik kabel LAN backbone dari router utama ke area target lalu mengonfigurasi TP-Link sebagai Access Point (topologi: Starlink Router → Kabel LAN → TP-Link AP). Hasilnya, jangkauan Wi-Fi lebih merata, koneksi lebih stabil, dan dead zone berkurang drastis.",
        tags: ["Starlink", "TP-Link AP", "LAN Cabling", "Network Troubleshooting", "Home Lab"]
    },
    "server": {
        title: "Server Maintenance",
        img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=900&auto=format&fit=crop",
        desc: "Optimasi jaringan lokal dan perawatan rutin hardware server perusahaan untuk menjaga kestabilan operasional serta meminimalkan downtime.",
        tags: ["Server Hardware", "LAN Optimization", "Maintenance", "Monitoring"]
    },
    "motion": {
        title: "3D Motion Graphic",
        img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=900&auto=format&fit=crop",
        desc: "Pembuatan aset visual multimedia dan animasi grafis 3D untuk kebutuhan company profile dan presentasi digital.",
        tags: ["Motion Graphic", "3D Visual", "Multimedia", "Branding"]
    },
    "video": {
        title: "Video Editing",
        img: "https://images.unsplash.com/photo-1626544827763-d516dce335e2?q=80&w=900&auto=format&fit=crop",
        desc: "Produksi dan penyuntingan video pendek untuk kampanye media sosial lengkap dengan transisi dinamis dan efek visual mekanik.",
        tags: ["Video Editing", "Color Grading", "Social Media", "Sound Design"]
    }
};

const modal = document.getElementById('project-modal'),
      modalClose = document.getElementById('modal-close'),
      modalTitle = document.getElementById('modal-title'),
      modalImg = document.getElementById('modal-img'),
      modalDesc = document.getElementById('modal-desc'),
      modalTags = document.getElementById('modal-tags');

document.querySelectorAll('.work__card').forEach(card => {
    card.addEventListener('click', () => {
        const key = card.getAttribute('data-project');
        const data = projectsData[key];
        if (!data) return;

        modalTitle.textContent = data.title;
        modalImg.src = data.img;
        modalImg.alt = data.title;
        modalDesc.textContent = data.desc;

        modalTags.innerHTML = '';
        data.tags.forEach(tag => {
            const span = document.createElement('span');
            span.classList.add('modal__tag');
            span.textContent = tag;
            modalTags.appendChild(span);
        });

        modal.classList.add('show-modal');
    });
});

if (modalClose) {
    modalClose.addEventListener('click', () => {
        modal.classList.remove('show-modal');
    });
}

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show-modal');
    }
});

/* ========== CONTACT FORM (DEMO) ========== */
const contactForm = document.getElementById('contact-form'),
      formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        formStatus.style.display = 'block';
        formStatus.textContent = 'Pesan berhasil dikirim! Terima kasih sudah menghubungi.';
        contactForm.reset();
        setTimeout(() => {
            formStatus.style.display = 'none';
        }, 4000);
    });
}
