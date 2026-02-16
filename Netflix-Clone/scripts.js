/**
 * Netflix Clone - JavaScript Functionality
 * For Educational Purposes Only
 */

// ============================================
// NAVIGATION BAR FUNCTIONALITY
// ============================================

// Change navbar background on scroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle (for responsive design)
const mobileMenuButton = document.createElement('button');
mobileMenuButton.className = 'mobile-menu-btn';
mobileMenuButton.innerHTML = `
    <svg viewBox="0 0 24 24" width="24" height="24">
        <path fill="#fff" d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"></path>
    </svg>
`;
mobileMenuButton.style.cssText = `
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    padding: 8px;
`;

if (window.innerWidth <= 992) {
    mobileMenuButton.style.display = 'block';
    navbar.querySelector('.nav-left').prepend(mobileMenuButton);
}

window.addEventListener('resize', () => {
    if (window.innerWidth <= 992) {
        mobileMenuButton.style.display = 'block';
    } else {
        mobileMenuButton.style.display = 'none';
    }
});

// ============================================
// SEARCH FUNCTIONALITY
// ============================================

const searchBox = document.querySelector('.search-box');
const searchInput = searchBox.querySelector('input');
const searchIcon = searchBox.querySelector('svg');

let isSearchActive = false;

searchIcon.addEventListener('click', () => {
    if (window.innerWidth <= 992) {
        searchBox.style.cssText = `
            position: absolute;
            right: 60px;
            background: #000;
            border: 1px solid #fff;
        `;
        searchInput.style.width = '180px';
        searchInput.focus();
        isSearchActive = true;
    }
});

searchInput.addEventListener('blur', () => {
    if (window.innerWidth <= 992 && !isSearchActive) {
        searchBox.style.cssText = '';
        searchInput.style.width = '0';
        searchInput.value = '';
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) {
            searchContent(query);
        }
    }
});

function searchContent(query) {
    // In a real app, this would search through content
    console.log(`Searching for: ${query}`);
    alert(`Búsqueda simulada para: "${query}"\n\nEn una aplicación real, esto mostraría los resultados de búsqueda.`);
}

// ============================================
// CARD INTERACTIONS
// ============================================

const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.zIndex = '100';
    });

    card.addEventListener('mouseleave', () => {
        card.style.zIndex = '1';
    });
});

// Like button functionality
const likeButtons = document.querySelectorAll('.card-btn.like');

likeButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const isLiked = button.classList.toggle('liked');
        
        if (isLiked) {
            button.innerHTML = `
                <svg viewBox="0 0 24 24" width="24" height="24">
                    <path fill="#e50914" d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"></path>
                </svg>
            `;
            button.style.borderColor = '#e50914';
        } else {
            button.innerHTML = `
                <svg viewBox="0 0 24 24" width="24" height="24">
                    <path fill="#fff" d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"></path>
                </svg>
            `;
            button.style.borderColor = 'rgba(255, 255, 255, 0.7)';
        }
    });
});

// Add to list functionality
const addButtons = document.querySelectorAll('.card-btn.add');

addButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const isAdded = button.classList.toggle('added');
        
        if (isAdded) {
            button.style.background = '#e50914';
            button.style.borderColor = '#e50914';
        } else {
            button.style.background = 'rgba(42, 42, 42, 0.6)';
            button.style.borderColor = 'rgba(255, 255, 255, 0.7)';
        }
    });
});

// ============================================
// HERO SECTION FUNCTIONALITY
// ============================================

const playButton = document.querySelector('.btn-play');
const infoButton = document.querySelector('.btn-info');

playButton.addEventListener('click', () => {
    alert('Reproducción iniciada (simulación)\n\nEn una aplicación real, esto comenzaría a reproducir el contenido.');
});

infoButton.addEventListener('click', () => {
    alert('Información detallada (simulación)\n\nEn una aplicación real, esto mostraría una página con información más detallada sobre el contenido.');
});

// ============================================
// HORIZONTAL SCROLLING FOR ROWS
// ============================================

const rows = document.querySelectorAll('.row-content');

rows.forEach(row => {
    // Add scroll buttons
    const scrollLeft = document.createElement('button');
    scrollLeft.className = 'scroll-btn scroll-left';
    scrollLeft.innerHTML = `
        <svg viewBox="0 0 24 24" width="24" height="24">
            <path fill="#fff" d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path>
        </svg>
    `;
    scrollLeft.style.cssText = `
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(0, 0, 0, 0.5);
        border: none;
        width: 40px;
        height: 100%;
        cursor: pointer;
        z-index: 10;
        opacity: 0;
        transition: opacity 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
    `;

    const scrollRight = document.createElement('button');
    scrollRight.className = 'scroll-btn scroll-right';
    scrollRight.innerHTML = `
        <svg viewBox="0 0 24 24" width="24" height="24">
            <path fill="#fff" d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path>
        </svg>
    `;
    scrollRight.style.cssText = `
        position: absolute;
        right: 0;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(0, 0, 0, 0.5);
        border: none;
        width: 40px;
        height: 100%;
        cursor: pointer;
        z-index: 10;
        opacity: 0;
        transition: opacity 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
    `;

    // Only add buttons if row has overflow
    if (row.scrollWidth > row.clientWidth) {
        row.parentElement.style.position = 'relative';
        row.parentElement.appendChild(scrollLeft);
        row.parentElement.appendChild(scrollRight);

        row.parentElement.addEventListener('mouseenter', () => {
            scrollLeft.style.opacity = '1';
            scrollRight.style.opacity = '1';
        });

        row.parentElement.addEventListener('mouseleave', () => {
            scrollLeft.style.opacity = '0';
            scrollRight.style.opacity = '0';
        });

        scrollLeft.addEventListener('click', () => {
            row.scrollBy({ left: -300, behavior: 'smooth' });
        });

        scrollRight.addEventListener('click', () => {
            row.scrollBy({ left: 300, behavior: 'smooth' });
        });
    }
});

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// PROFILE DROPDOWN
// ============================================

const profile = document.querySelector('.profile');
let dropdown = document.querySelector('.profile-dropdown');

if (!dropdown) {
    dropdown = document.createElement('div');
    dropdown.className = 'profile-dropdown';
    dropdown.innerHTML = `
        <div class="dropdown-content">
            <a href="#" class="dropdown-item">
                <img src="assets/images/profile.png" alt="Profile">
                <span>Usuario</span>
            </a>
            <a href="#" class="dropdown-item">
                <img src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" alt="Kids">
                <span>Niños</span>
            </a>
            <a href="#" class="dropdown-item">
                <img src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" alt="Profile 2">
                <span>Perfil 2</span>
            </a>
            <a href="#" class="dropdown-item manage-profiles">
                <span>Administrar perfiles</span>
            </a>
            <hr>
            <a href="#" class="dropdown-item">Cuenta</a>
            <a href="#" class="dropdown-item">Centro de ayuda</a>
            <a href="#" class="dropdown-item logout">Cerrar sesión en Netflix</a>
        </div>
    `;
    dropdown.style.cssText = `
        position: absolute;
        top: 60px;
        right: 60px;
        background: rgba(0, 0, 0, 0.9);
        border-radius: 4px;
        padding: 10px 0;
        min-width: 200px;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1001;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
    `;
    
    document.body.appendChild(dropdown);

    const dropdownStyle = document.createElement('style');
    dropdownStyle.textContent = `
        .dropdown-content hr {
            border: none;
            border-top: 1px solid #333;
            margin: 8px 0;
        }
        .dropdown-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 10px 20px;
            color: #fff;
            font-size: 14px;
            transition: background 0.2s ease;
        }
        .dropdown-item:hover {
            background: rgba(255, 255, 255, 0.1);
        }
        .dropdown-item img {
            width: 32px;
            height: 32px;
            border-radius: 4px;
        }
        .dropdown-item.manage-profiles {
            color: #aaa;
        }
        .dropdown-item.logout {
            color: #aaa;
        }
    `;
    document.head.appendChild(dropdownStyle);
}

let isDropdownOpen = false;

profile.addEventListener('click', (e) => {
    e.stopPropagation();
    isDropdownOpen = !isDropdownOpen;
    dropdown.style.opacity = isDropdownOpen ? '1' : '0';
    dropdown.style.visibility = isDropdownOpen ? 'visible' : 'hidden';
});

document.addEventListener('click', () => {
    if (isDropdownOpen) {
        isDropdownOpen = false;
        dropdown.style.opacity = '0';
        dropdown.style.visibility = 'hidden';
    }
});

dropdown.addEventListener('click', (e) => {
    e.stopPropagation();
});

// ============================================
// NOTIFICATIONS
// ============================================

const notifications = document.querySelector('.notifications');

notifications.addEventListener('click', () => {
    alert('Notificaciones (simulación)\n\nEn una aplicación real, esto mostraría un panel con tus notificaciones.');
});

// ============================================
// LAZY LOADING IMAGES
// ============================================

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
            img.classList.remove('loading');
            observer.unobserve(img);
        }
    });
}, {
    rootMargin: '50px 0px',
    threshold: 0.1
});

document.querySelectorAll('.card img').forEach(img => {
    img.classList.add('loading');
    imageObserver.observe(img);
});

// ============================================
// KEYBOARD NAVIGATION
// ============================================

document.addEventListener('keydown', (e) => {
    // ESC key closes dropdown
    if (e.key === 'Escape') {
        if (isDropdownOpen) {
            isDropdownOpen = false;
            dropdown.style.opacity = '0';
            dropdown.style.visibility = 'hidden';
        }
    }

    // Arrow keys for horizontal scrolling
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const activeElement = document.activeElement;
        if (activeElement.tagName !== 'INPUT' && activeElement.tagName !== 'TEXTAREA') {
            const row = document.querySelector('.row-content');
            if (row) {
                e.preventDefault();
                row.scrollBy({ left: e.key === 'ArrowLeft' ? -200 : 200, behavior: 'smooth' });
            }
        }
    }
});

// ============================================
// TOUCH SUPPORT FOR MOBILE
// ============================================

let touchStartX = 0;
let touchEndX = 0;

rows.forEach(row => {
    row.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    row.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            row.scrollBy({ left: diff > 0 ? 200 : -200, behavior: 'smooth' });
        }
    }
});

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Netflix Clone loaded successfully!');
    console.log('Features implemented:');
    console.log('- Navbar with scroll effect');
    console.log('- Search functionality');
    console.log('- Card hover effects');
    console.log('- Like and Add to list buttons');
    console.log('- Horizontal scrolling');
    console.log('- Responsive design');
    console.log('- Touch support');
    console.log('- Keyboard navigation');
    console.log('- Profile dropdown menu');
});

// ============================================
// ANIMATE ON SCROLL
// ============================================

const animateOnScroll = () => {
    const elements = document.querySelectorAll('.row');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
};

animateOnScroll();
