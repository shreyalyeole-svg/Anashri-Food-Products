// Product Data
const products = {
    haldi: {
        name: "Turmeric Powder",
        hindi: "हळद पावडर",
        icon: "fas fa-seedling",
        color: "linear-gradient(135deg, #e6a800, #c48c00)",
        desc: "Pure turmeric powder with high curcumin content. Natural rich colour and authentic aroma. Perfect for everyday cooking and traditional recipes.",
        prices: [
            { size: "100g", price: "₹60" },
            { size: "250g", price: "₹100" },
            { size: "500g", price: "₹190" }
        ],
        points: [
            "100% Pure & Natural",
            "No artificial colours",
            "No chemicals added",
            "Hygienic packaging",
            "Self manufactured"
        ],
        whatsapp: "Haldi%20Powder%20order%20karna%20hai"
    },
    mirchi: {
        name: "Red Chilli Powder",
        hindi: "लाल तिखट",
        icon: "fas fa-pepper-hot",
        color: "linear-gradient(135deg, #a70b0b, #7a0808)",
        desc: "Made from carefully selected red chillies. Gives perfect heat and vibrant colour to your dishes without any artificial additives.",
        prices: [
            { size: "100g", price: "₹50" },
            { size: "250g", price: "₹90" },
            { size: "500g", price: "₹150" }
        ],
        points: [
            "100% Pure & Natural",
            "Balanced heat",
            "No artificial colours",
            "Consistent quality",
            "Traditional grinding"
        ],
        whatsapp: "Red%20Chilli%20Powder%20order%20karna%20hai"
    },
    dhania: {
        name: "Coriander-Cumin Powder",
        hindi: "धणे-जिरे पावडर",
        icon: "fas fa-leaf",
        color: "linear-gradient(135deg, #5a8a2a, #3f6b1c)",
        desc: "Freshly ground coriander and cumin seeds blended perfectly. Essential base for Indian curries with mild aromatic flavour.",
        prices: [
            { size: "100g", price: "₹50" },
            { size: "250g", price: "₹90" },
            { size: "500g", price: "₹150" }
        ],
        points: [
            "100% Pure & Natural",
            "Freshly ground",
            "No fillers",
            "Aromatic blend",
            "Hygienic packing"
        ],
        whatsapp: "Coriander%20Cumin%20Powder%20order%20karna%20hai"
    },
    khada: {
        name: "Khada Masala",
        hindi: "खडा मसाला",
        icon: "fas fa-mortar-pestle",
        color: "linear-gradient(135deg, #8b5a2b, #5d3a1a)",
        desc: "Whole spices blend for rich and authentic flavour. Ideal for making gravies, biryanis and traditional Maharashtrian dishes.",
        prices: [
            { size: "100g", price: "₹50" },
            { size: "250g", price: "₹90" },
            { size: "500g", price: "₹150" }
        ],
        points: [
            "Whole spices blend",
            "100% Natural",
            "Traditional recipe",
            "No chemicals",
            "Self manufactured"
        ],
        whatsapp: "Khada%20Masala%20order%20karna%20hai"
    },
    chicken: {
        name: "Special Chicken Masala",
        hindi: "स्पेशल चिकन मसाला",
        icon: "fas fa-drumstick-bite",
        color: "linear-gradient(135deg, #7a1f1f, #4a1010)",
        desc: "Our special secret blend of spices for restaurant-style chicken curry at home. Rich aroma and perfect balance of flavours.",
        prices: [
            { size: "100g", price: "₹50" },
            { size: "250g", price: "₹90" },
            { size: "500g", price: "₹150" }
        ],
        points: [
            "Special secret blend",
            "Restaurant style taste",
            "100% Pure & Natural",
            "No artificial colours",
            "Vidarbha style recipe"
        ],
        whatsapp: "Special%20Chicken%20Masala%20order%20karna%20hai"
    }
};

// Open Modal
function openModal(productId) {
    const p = products[productId];
    if (!p) return;

    const body = document.getElementById('modalBody');
    body.innerHTML = `
        <div class="modal-header">
            <div class="modal-icon" style="background: ${p.color}">
                <i class="${p.icon}"></i>
            </div>
            <div>
                <h2>${p.name}</h2>
                <p>${p.hindi}</p>
            </div>
        </div>
        <p class="modal-desc">${p.desc}</p>
        
        <div class="modal-prices">
            <h4>Available Sizes & Prices</h4>
            ${p.prices.map(pr => `
                <div class="price-row">
                    <span>${pr.size}</span>
                    <span>${pr.price}</span>
                </div>
            `).join('')}
        </div>

        <ul class="modal-points">
            ${p.points.map(pt => `<li>${pt}</li>`).join('')}
        </ul>

        <a href="https://wa.me/917038237107?text=${p.whatsapp}" target="_blank" class="modal-order-btn">
            <i class="fab fa-whatsapp"></i> WhatsApp pe Order Karein
        </a>
    `;

    document.getElementById('productModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    document.getElementById('productModal').classList.remove('active');
    document.body.style.overflow = '';
}

// Close on outside click
document.getElementById('productModal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
});

// Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Active nav on scroll
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === `#${current}`) {
            a.classList.add('active');
        }
    });
});

// Contact form
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Dhanyavaad! Aapki enquiry receive ho gayi hai.\n\nJaldi contact karenge ya WhatsApp pe message karein: 7038237107');
    this.reset();
});