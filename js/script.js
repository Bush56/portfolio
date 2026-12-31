tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        midnight: '#0B0F19',
        cardDark: '#111827',
        indigoAccent: '#6366F1',
        cyanAccent: '#38BDF8',
        silverMuted: '#94A3B8',
        surface: '#111827',
        surfaceLight: '#1F2937',
        accent: '#6366F1', // Indigo
        cyan: '#38BDF8',   // Electric Cyan
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      }
    }
  }
}
tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          colors: {
            midnight: '#0B0F19',
            surface: '#111827',
            surfaceLight: '#1F2937',
            accent: '#6366F1', // Indigo
            cyan: '#38BDF8',   // Electric Cyan
          },
        },
      },
    }
// 8 Specified Projects Data
const projectsData = [
  {
    id: 0,
    title: "Mobily Pay",
    subtitle: "Fintech E-Wallet & Payment Interface",
    link:"https://mobilypay.sa/",
    category: "divi",
    image: "./img/portfolio/project-0.png",
    fallback: "./img/portfolio/project-0.png",
    client: "Mobily Telecom",
    role: "Lead UI Developer",
    stock: "Unsplash HD, Custom SVG Icons",
    result: "+210% Active User Onboarding",
    description: "Built a sleek, high-security financial payment interface with transaction analytics dashboard, real-time balance tracking, and biometric checkout authorization workflows.",
    techStack: ["React.js", "Tailwind CSS", "REST API", "Figma"]
  },
  {
    id: 1,
    title: "Little B Therapy",
    subtitle: "Pediatric Wellness & Appointment Portal",
    link:"https://littlebtherapy.com/",
    category: "elementor",
    image: "./img/portfolio/project-1.png",
    fallback: "./img/portfolio/project-1.png",
    client: "Little B Clinic",
    role: "Full Stack Web Developer",
    stock: "Freepik Premium Vectors, Google Fonts",
    result: "3x Direct Online Bookings",
    description: "Designed a comforting, accessible healthcare web portal featuring interactive therapy program guides, practitioner schedules, and secure client intake forms.",
    techStack: ["WordPress", "Custom PHP", "Tailwind CSS", "JavaScript"]
  },
  {
    id: 2,
    title: "United Motors Group",
    subtitle: "Automotive Fleet & Dealership Platform",
    link:"https://umc.com.sa/",
    category: "custom",
    image: "./img/portfolio/project-2.png",
    fallback: "./img/portfolio/project-2.png",
    client: "United Motors Group",
    role: "WordPress Architect",
    stock: "Adobe Stock Automotive Mockups",
    result: "99% Core Web Vitals Score",
    description: "Developed an enterprise-grade car catalog system with vehicle filtering by specification, virtual showroom tours, and real-time test drive booking modules.",
    techStack: ["Custom WP Theme", "WooCommerce", "MySQL", "GSAP Animations"]
  },
  {
    id: 3,
    title: "Agouni Ouzaraz",
    subtitle: "Eco-Tourism & Cultural Heritage Experience",
    link:"https://agouni-ouzaraz.com/",
    category: "elementor",
    image: "./img/portfolio/project-3.png",
    fallback: "./img/portfolio/project-3.png",
    client: "Heritage Travel Org",
    role: "UI/UX Designer & Dev",
    stock: "High-Res Photography Assets",
    result: "+85% Tour Reservations",
    description: "Crafted an immersive cultural tourism website showcasing heritage stays, interactive map navigation, multi-language support, and booking integrations.",
    techStack: ["HTML5/CSS3", "JavaScript", "Mapbox API", "Tailwind CSS"]
  },
  {
    id: 4,
    title: "Maknaz Resorts",
    subtitle: "Luxury Hospitality & Villa Booking Suite",
    link:"https://www.maknaz.info/",
    category: "divi",
    image: "./img/portfolio/project-4.png",
    fallback: "./img/portfolio/project-4.png",
    client: "Maknaz Group",
    role: "Senior Web Developer",
    stock: "Architectural Asset Suite",
    result: "+140% Mobile Direct Revenue",
    description: "Custom WooCommerce accommodation engine featuring seasonal rate management, room availability calendars, and instant payment integration.",
    techStack: ["WordPress", "PHP", "WooCommerce", "Tailwind CSS"]
  },
  {
    id: 5,
    title: "Dominica Studios",
    subtitle: "Creative Agency & Production Portfolio",
    link:"https://videomentum.com/studios/dominica/",
    category: "custom",
    image: "./img/portfolio/project-5.png",
    fallback: "./img/portfolio/project-5.png",
    client: "Dominica Media",
    role: "Creative Director & Developer",
    stock: "Custom Video Assets",
    result: "Award-Nominated Aesthetic UI",
    description: "Engineered a high-impact dark mode media portfolio with video background playback, custom transitions, and interactive showreel showcases.",
    techStack: ["React.js", "Three.js", "Tailwind CSS", "Framer Motion"]
  },
  {
    id: 6,
    title: "Place For Paws",
    subtitle: "Pet Care & Veterinary E-Commerce Store",
    link:"#",
    category: "custom",
    image: "./img/portfolio/project-6.png",
    fallback: "./img/portfolio/project-6.png",
    client: "Paws Care Co.",
    role: "E-Commerce Specialist",
    stock: "Unsplash Animal Imagery",
    result: "+180% Monthly Sales",
    description: "Full-scale e-commerce store with subscription box options, pet nutrition calculators, and frictionless express guest checkout.",
    techStack: ["WooCommerce", "Stripe API", "Custom PHP", "Tailwind CSS"]
  },
  {
    id: 7,
    title: "WPStylo Studio",
    subtitle: "Official Design System & Web Framework",
    link:"https://wpstylo.com",
    category: "custom",
    image: "./img/portfolio/project-7.png",
    fallback: "./img/portfolio/project-7.png",
    client: "WPStylo Internal",
    role: "Founder & Lead Developer",
    stock: "Custom WPStylo Vector Tokens",
    result: "Used by 50+ Clients Globally",
    description: "Proprietary lightweight WordPress starter boilerplate and UI kit developed for ultra-fast site creation with zero code bloat.",
    techStack: ["WordPress Core", "PHP 8.2", "Tailwind CSS", "Gutenberg"]
  },
  {
    id: 8,
    title: "Stylo Woocommerce pickup plugin",
    subtitle: "plugin",
    link:"https://wordpress.org/plugins/stylo-pickup-status-emails-woocommerce/",
    category: "plugin",
    image: "./img/portfolio/plugin.png",
    fallback: "./img/portfolio/plugin.png",
    client: "wordpress.org",
    role: "Developer",
    stock: "Custom plugin development",
    result: "Used by 50+ Clients Globally",
    description: "An open-source WooCommerce extension created to handle local pickup status notifications, sending customized transactional pickup emails directly to customers upon order fulfillment.",
    techStack: ["WordPress Core", "PHP 8.2", "Tailwind CSS", "Gutenberg"]
  },
  {
    id: 9,
    title: "Banner Design",
    subtitle: "desgin",
    link:"https://bushratouseef.com/img/portfolio/design-0.jpg",
    category: "design",
    image: "./img/portfolio/design-0.jpg",
    fallback: "./img/portfolio/design-0.jpg",
    role: "Designer",
    description: "",
    techStack: ["Photoshop", "Figma"]
  },
  {
    id: 10,
    title: "Web Design",
    subtitle: "design",
    link:"https://bushratouseef.com/img/portfolio/design-1.jpg",
    category: "design",
    image: "./img/portfolio/design-1.jpg",
    fallback: "./img/portfolio/design-1.jpg",
    role: "Designer",
    description: "",
    techStack: ["Photoshop", "Figma"]
  },
  {
    id: 11,
    title: "Web Design",
    subtitle: "design",
    link:"https://bushratouseef.com/img/portfolio/design-2.jpg",
    category: "design",
    image: "./img/portfolio/design-2.jpg",
    fallback: "./img/portfolio/design-2.jpg",
    role: "Designer",
    description: "",
    techStack: ["Photoshop", "Figma"]
  },
  {
    id: 12,
    title: "Banner Design",
    subtitle: "design",
    link:"https://bushratouseef.com/img/portfolio/design-3.jpg",
    category: "design",
    image: "./img/portfolio/design-3.jpg",
    fallback: "./img/portfolio/design-3.jpg",
    role: "Designer",
    description: "",
    techStack: ["Photoshop", "Figma"]
  },
  {
    id: 13,
    title: "Banner Design",
    subtitle: "design",
    link:"https://bushratouseef.com/img/portfolio/design-4.jpg",
    category: "design",
    image: "./img/portfolio/design-4.jpg",
    fallback: "./img/portfolio/design-4.jpg",
    role: "Designer",
    description: "",
    techStack: ["Photoshop", "Figma"]
  },
  {
    id: 13,
    title: "Logo Design",
    subtitle: "design",
    link:"https://bushratouseef.com/img/portfolio/design-5.jpg",
    category: "design",
    image: "./img/portfolio/design-5.jpg",
    fallback: "./img/portfolio/design-5.jpg",
    role: "Designer",
    description: "",
    techStack: ["Photoshop"]
  }
];

// State Variables
let currentFilter = 'all';
let filteredProjects = [...projectsData];
let currentIndex = 0;
let itemsPerPage = getItemsPerPage();
let autoPlayTimer = null;

// DOM Elements
const sliderTrack = document.getElementById('sliderTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const sliderDots = document.getElementById('sliderDots');
const progressBar = document.getElementById('sliderProgressBar');
const filterButtons = document.querySelectorAll('.filter-btn');

// Modal DOM Elements
const projectModal = document.getElementById('projectModal');
const modalContainer = document.getElementById('modalContainer');
const closeModalBtn = document.getElementById('closeModalBtn');
const closeModalBottomBtn = document.getElementById('closeModalBottomBtn');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const modalCategory = document.getElementById('modalCategory');
const modalClient = document.getElementById('modalClient');
const modalRole = document.getElementById('modalRole');
const modalStock = document.getElementById('modalStock');
const modalResult = document.getElementById('modalResult');
const modalDescription = document.getElementById('modalDescription');
const modalTechStack = document.getElementById('modalTechStack');

function getItemsPerPage() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

// Render Carousel
function renderSlider() {
  sliderTrack.innerHTML = '';
  
  filteredProjects.forEach((project) => {
    const card = document.createElement('div');
    card.className = `glass-card flex-shrink-0 cursor-pointer rounded-2xl overflow-hidden flex flex-col group`;
    card.style.width = `calc((100% - ${(itemsPerPage - 1) * 24}px) / ${itemsPerPage})`;

    card.innerHTML = `
      <div class="relative w-full h-52 overflow-hidden bg-slate-950 border-b border-slate-800">
        <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" onerror="this.src='${project.fallback}'">
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
        <span class="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold bg-indigo-500/80 text-white uppercase backdrop-blur-md">
          ${project.category}
        </span>
      </div>
      <div class="p-5 flex flex-col justify-between flex-grow space-y-3">
        <div>
          <h3 class="text-base font-bold text-white font-heading group-hover:text-cyan-400 transition-colors">${project.title} 
          </h3>
          <p class="text-xs text-slate-400 mt-1 line-clamp-2">${project.subtitle}</p>
          <br>
          <a class="px-3 py-1 rounded-md text-xs text-white border border-slate-700" target="_blank" href='${project.link}'> Vist live website</a>
        </div>
        <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-silverMuted">
          <span>${project.role}</span>
          <span class="text-cyan-400 font-semibold group-hover:translate-x-1 transition-transform">Details &rarr;</span>
        </div>
      </div>
    `;

    card.addEventListener('click', () => openModal(project));
    sliderTrack.appendChild(card);
  });

  updateSliderPosition();
  renderDots();
}

function updateSliderPosition() {
  const maxIndex = Math.max(0, filteredProjects.length - itemsPerPage);
  if (currentIndex > maxIndex) currentIndex = maxIndex;

  const cardWidth = sliderTrack.children[0]?.getBoundingClientRect().width || 0;
  const gap = 24;
  const translateX = -(currentIndex * (cardWidth + gap));
  
  sliderTrack.style.transform = `translateX(${translateX}px)`;

  prevBtn.disabled = false;
  nextBtn.disabled = false;

  const totalSteps = Math.max(1, filteredProjects.length - itemsPerPage + 1);
  const progressPercent = ((currentIndex + 1) / totalSteps) * 100;
  progressBar.style.width = `${Math.min(100, progressPercent)}%`;

  updateActiveDots();
}

function renderDots() {
  sliderDots.innerHTML = '';
  const totalPages = Math.max(1, filteredProjects.length - itemsPerPage + 1);

  if (totalPages <= 1) return;

  for (let i = 0; i < totalPages; i++) {
    const dot = document.createElement('button');
    dot.className = `w-2.5 h-2.5 rounded-full transition-all ${i === currentIndex ? 'bg-cyan-400 w-6' : 'bg-slate-700'}`;
    dot.addEventListener('click', () => {
      currentIndex = i;
      updateSliderPosition();
      restartAutoPlay();
    });
    sliderDots.appendChild(dot);
  }
}

function updateActiveDots() {
  Array.from(sliderDots.children).forEach((dot, idx) => {
    if (idx === currentIndex) {
      dot.className = 'w-6 h-2.5 rounded-full bg-cyan-400 transition-all';
    } else {
      dot.className = 'w-2.5 h-2.5 rounded-full bg-slate-700 transition-all';
    }
  });
}

// Continuous Next & Prev Step
function slideNext() {
  const maxIndex = Math.max(0, filteredProjects.length - itemsPerPage);
  if (currentIndex >= maxIndex) {
    currentIndex = 0; // Smooth loop back to beginning
  } else {
    currentIndex++;
  }
  updateSliderPosition();
}

function slidePrev() {
  const maxIndex = Math.max(0, filteredProjects.length - itemsPerPage);
  if (currentIndex <= 0) {
    currentIndex = maxIndex; // Jump to end
  } else {
    currentIndex--;
  }
  updateSliderPosition();
}

// Nav Controls
prevBtn.addEventListener('click', () => {
  slidePrev();
  restartAutoPlay();
});

nextBtn.addEventListener('click', () => {
  slideNext();
  restartAutoPlay();
});

// Auto-Play Engine
function startAutoPlay() {
  if (!autoPlayTimer) {
    autoPlayTimer = setInterval(slideNext, 3000);
  }
}

function stopAutoPlay() {
  clearInterval(autoPlayTimer);
  autoPlayTimer = null;
}

function restartAutoPlay() {
  stopAutoPlay();
  startAutoPlay();
}

// Pause slider movement when hovering over track
sliderTrack.parentElement.addEventListener('mouseenter', stopAutoPlay);
sliderTrack.parentElement.addEventListener('mouseleave', startAutoPlay);

// Category Filter Clicks
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => {
      b.className = 'filter-btn px-4 py-2 rounded-xl text-xs font-semibold transition-all glass-panel text-slate-300 hover:text-white hover:border-indigo-500/40';
    });
    btn.className = 'filter-btn px-4 py-2 rounded-xl text-xs font-semibold transition-all bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-lg shadow-indigo-600/25';

    const filter = btn.getAttribute('data-filter');
    currentFilter = filter;

    if (filter === 'all') {
      filteredProjects = [...projectsData];
    } else {
      filteredProjects = projectsData.filter(p => p.category === filter);
    }

    currentIndex = 0;
    renderSlider();
    restartAutoPlay();
  });
});

// Modal Operations
function openModal(project) {
  stopAutoPlay();
  modalImage.src = project.image;
  modalImage.onerror = () => { modalImage.src = project.fallback; };
  modalTitle.textContent = project.title;
  modalSubtitle.textContent = project.subtitle;
  modalCategory.textContent = project.category;
  modalClient.textContent = `Client: ${project.client}`;
  modalRole.textContent = project.role;
  modalStock.textContent = project.stock;
  modalResult.textContent = project.result;
  modalDescription.textContent = project.description;

  modalTechStack.innerHTML = '';
  project.techStack.forEach(tech => {
    const badge = document.createElement('span');
    badge.className = 'px-3 py-1 rounded-lg text-xs font-semibold bg-slate-800/80 text-slate-300 border border-slate-700';
    badge.textContent = tech;
    modalTechStack.appendChild(badge);
  });

  projectModal.classList.remove('opacity-0', 'pointer-events-none');
  modalContainer.classList.remove('scale-95');
  modalContainer.classList.add('scale-100');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  projectModal.classList.add('opacity-0', 'pointer-events-none');
  modalContainer.classList.remove('scale-100');
  modalContainer.classList.add('scale-95');
  document.body.style.overflow = '';
  startAutoPlay();
}

closeModalBtn.addEventListener('click', closeModal);
closeModalBottomBtn.addEventListener('click', closeModal);
projectModal.addEventListener('click', (e) => {
  if (e.target === projectModal) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// Form Submission Mock
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been sent to Bushra Touseef (WPStylo). I will respond shortly.');
    e.target.reset();
  });
}

// Interactive Canvas Particles
const canvas = document.getElementById('particleCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;
let particles = [];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener('resize', () => {
  resizeCanvas();
  const newItems = getItemsPerPage();
  if (newItems !== itemsPerPage) {
    itemsPerPage = newItems;
    renderSlider();
  }
});

resizeCanvas();

class Particle {
  constructor() {
    this.x = Math.random() * (canvas ? canvas.width : 1000);
    this.y = Math.random() * (canvas ? canvas.height : 1000);
    this.size = Math.random() * 1.5 + 0.5;
    this.speedX = Math.random() * 0.4 - 0.2;
    this.speedY = Math.random() * 0.4 - 0.2;
    this.opacity = Math.random() * 0.5 + 0.2;
  }
  update() {
    if (!canvas) return;
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }
  draw() {
    if (!ctx) return;
    ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

if (canvas) {
  for (let i = 0; i < 45; i++) {
    particles.push(new Particle());
  }
}

function animateParticles() {
  if (!ctx || !canvas) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}

window.onload = () => {
  renderSlider();
  startAutoPlay();
  if (canvas) animateParticles();
};