// assets/js/product.js

// Load header, sidebar, footer
fetch('components/navbar.html')
  .then(res => res.text())
  .then(data => { document.getElementById('navbar').innerHTML = data; });

fetch('components/product-nav.html')
.then(res => res.text())
.then(data => {
document.getElementById('sidebar').innerHTML = data;

 // ✅ Clear any previous active class
 document.querySelectorAll('#navbar a').forEach(link => {
  link.classList.remove('active');
});
const isProductPage = window.location.pathname.includes("products.html");
    if (isProductPage) {
      const navLinks = document.querySelectorAll('#navbar a');
      navLinks.forEach(link => {
        if (link.textContent.trim().toLowerCase().includes('products')) {
          link.classList.add('active');
        }
      });
    }

// After sidebar is loaded, mark active link
const params = new URLSearchParams(window.location.search);
const category = params.get('category') || 'all';

document.querySelectorAll('#sidebar a').forEach(link => {
    if (link.href.includes(`category=${category}`)) {
    link.classList.add('active');
    }
});
});
fetch('components/footer.html')
  .then(res => res.text())
  .then(data => { document.getElementById('footer').innerHTML = data; });

// Get category from URL
const params = new URLSearchParams(window.location.search);
const category = params.get('category') || 'all';

// Example data (adjust paths as needed)
const products = {
  "biscuits-cakes": [
    { name: "Madeleines", image: "assets/images/products/madeleines.jpeg" },
    { name: "Wafers", image: "assets/images/products/wafers.jpeg" },
    { name: "Cookies", image: "assets/images/products/cookies.jpeg" },
    { name: "Tea biscuits", image: "assets/images/products/teabiscuits.jpeg" },
    { name: "Donuts", image: "assets/images/products/donuts.jpeg" },
    { name: "KIDS RANGE", image: "assets/images/products/kidsrange.jpeg" }
  ],
  "canned-food-dairy": [
    { name: "Canned Fish", image: "assets/images/products/cannedfish.jpeg" },
    { name: "Milk Powder", image: "assets/images/products/milkpowder.jpeg" },
    { name: "Evaporated", image: "assets/images/products/evaporated.jpeg" },
    { name: "Tomato Paste", image: "assets/images/products/tomato-paste.jpeg" },
    { name: "Others", image: "assets/images/products/others.jpeg" }
  ],
  "hygiene-cleaning": [
    { name: "Toiletries", image: "assets/images/products/toiletries.jpeg" },
    { name: "Tissue", image: "assets/images/products/tissue.jpeg" },
    { name: "Kitchen Roll", image: "assets/images/products/kitchen-roll.jpeg" },
    { name: "Toilet Paper", image: "assets/images/products/toilet-paper.jpeg" },
    { name: "Cleaning Supplies", image: "assets/images/products/cleaning-supplies.jpeg" }
  ],
  "candies-confectionery": [
    { name: "Lollipop", image: "assets/images/products/lollipop.jpeg" },
    { name: "Bubble Gum", image: "assets/images/products/bubble-gum.jpeg" },
    { name: "Candy Coated", image: "assets/images/products/candy-coated.jpeg" },
    { name: "Gummies", image: "assets/images/products/gummies.jpeg" }
  ],
  "beverage": [
    { name: "Juice", image: "assets/images/products/juice.jpeg" },
    { name: "Energy Drink", image: "assets/images/products/energy-drink.jpeg" },
    { name: "Sorft Drink", image: "assets/images/products/soft-drink.jpeg" }
  ],
  "private-label-description": []
  // Add other categories...
};

// Set title
document.getElementById('category-title').textContent = category
  .replace(/-/g, ' ')
  .replace(/\b\w/g, l => l.toUpperCase());

// Render products
const grid = document.getElementById('product-grid');
if (category === 'private-label-description') {
  grid.innerHTML = `
    <div class="private-label-description">
      <h2>Looking to create your own brand?</h2>
      <p>
        At ALLGLOB, we make private label simple, strategic, and tailored to your market.
        Whether you're a distributor, importer, or supermarket chain, we support you from
        product selection to packaging design and final delivery.
      </p>
      <p>
        We offer private label and OEM services in a wide range of fast-moving categories —
        including biscuits, beverages, and pasta — with flexible volumes and packaging
        formats to suit your needs.
      </p>
      <p>
        Our team works with certified manufacturing partners to ensure your product meets
        local regulations, achieves strong shelf appeal, and reflects the quality your brand
        stands for. With full confidentiality and export support, ALLGLOB is your trusted
        partner for launching or expanding your brand across borders.
      </p>
    </div>
  `;
} else if (products[category]) {
  products[category].forEach(item => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <p>${item.name}</p>
    `;
    grid.appendChild(card);
  });
} else {
  grid.textContent = "No products found.";
}

