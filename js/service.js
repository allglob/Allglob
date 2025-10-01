// === Load parts ===
fetch('components/navbar.html')
  .then(res => res.text())
  .then(data => document.getElementById('navbar').innerHTML = data);

fetch('components/footer.html')
  .then(res => res.text())
  .then(data => document.getElementById('footer').innerHTML = data);

// Load sidebar
fetch('components/service-nav.html')
  .then(res => res.text())
  .then(data => {
    document.getElementById('side-nav-serv').innerHTML = data;

     // ✅ Clear any previous active class
  document.querySelectorAll('#navbar a').forEach(link => {
    link.classList.remove('active');
  });
const isServicePage = window.location.pathname.includes("services.html");
    if (isServicePage) {
      const navLinks = document.querySelectorAll('#navbar a');
      navLinks.forEach(link => {
        if (link.textContent.trim().toLowerCase().includes('services')) {
          link.classList.add('active');
        }
      });
    }

    // // Handle expand/collapse on parent click
    // document.querySelectorAll('.parent-link').forEach(parentLink => {
    //   parentLink.addEventListener('click', function (e) {
    //     e.preventDefault();
    //     this.parentElement.classList.toggle('open');
    //   });
    // });

    // Highlight active sub-service
    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');

    if (category) {
      document.querySelectorAll('.submenu a').forEach(link => {
        if (link.href.includes(category)) {
          link.classList.add('active');
          link.closest('.parent').classList.add('open'); // expand parent
        }
      });
    }
  });

// === Data ===
const data = [
  {
    key: "export-management",
    name: "Export Management Services",
    items: [
      {
        key: "export-representation",
        name: "Export Representation",
        icon: "assets/icons/export-representation.png",
        quote: "Your Product, Our mission",
        content: [
          "At ALLGLOB, we act as the external export department for manufacturers who want to grow beyond their local market without building an in-house export team. Our Export Representation service is designed to give your factory immediate access to international markets, while we handle the complexity of cross-border trade.",
          "From identifying qualified distributors to negotiating contracts, managing export documents, and overseeing logistics; we represent your brand, protect your margins, and ensure your products reach the right buyers.",
          "You focus on production; we take care of positioning, promotion, and professional follow-up with international clients.",
          "We work under clear terms, with confidentiality, and only represent products we believe in. Whether you're aiming to enter West Africa, the Gulf, or Europe, ALLGLOB brings the connections, experience, and commitment to make it happen."
        ]
      },
      {
        key: "market-access",
        name: "Market Access",
        icon: "assets/icons/market-access.png",
        quote: "Compliance is the passport to global markets",
        content: [
          "Every market has its own rules and at ALLGLOB, we make sure your products are ready to meet them. Our Market Access & Product Registration service ensures that your goods comply with all regulatory, labeling, and certification requirements in your target countries.",
          "We support you through every step:",
          "• Reviewing ingredients and packaging against local standards",
          "• Translating and adapting labels for compliance",
          "• Guiding you through mandatory registrations and certifications (e.g. health approvals, barcodes, import licenses)",
          "Whether you're exporting to West Africa, the Gulf region, or Europe, we simplify the administrative side of international trade so you can enter new markets with confidence and speed. With ALLGLOB, your products won’t get stuck at customs — they’ll be ready to land on shelves, fully compliant and correctly positioned."
        ]
      },
      {
        key: "trade-negotiation",
        name: "Trade Negotiation & Sales Support",
        icon: "assets/icons/trade-negotiation.png",
        quote: "Let’s close the deal together",
        content: [
          "At ALLGLOB, we don’t just open door, we close deals. Through our Trade Negotiation & Sales Support service, we act as your frontline in export sales: identifying reliable buyers, pitching your products, and negotiating terms that protect your pricing and brand integrity.",
          "We understand regional business cultures, buyer behaviors, and market expectations. Whether it's agreeing on MOQs, payment terms, Incoterms, or delivery timelines ; we ensure you get fair, clear, and scalable agreements.",
          "And we don’t stop at the first order. We stay involved to ensure proper execution, payment follow-up, and long-term relationship-building with your clients.",
          "By choosing ALLGLOB as your sales partner abroad, you gain a proactive, multilingual, and trusted sales force, dedicated to turning interest into orders."
        ]
      }
    ]
  },
  {
    key: "sourcing-supply-services",
    name: "Sourcing & Supply Services",
    items: [
      {
        key: "sourcing-supply",
        name: "Product Sourcing & Supplier Matching",
        icon: "assets/icons/product-sourcing.png",
        quote: "Your Product, Our mission",
        content: [
          "Based on your product specifications, target market, and budget, we identify and secure the most suitable manufacturers for your business.",
          "Our sourcing service focuses on matching you with partners who offer competitive prices, consistent quality, export-ready packaging, and reliable lead times.",
          "Thanks to our on-the-ground presence and local expertise, we streamline the process, minimize risk, and accelerate your go-to-market timeline; whether you're sourcing for wholesale, retail, or private label.",
          "⭐ Our Added Value: We provide access to a trusted network of pre-qualified suppliers and negotiate on your behalf to ensure transparency, cost-efficiency, and aligned expectations from day one."
        ]
      },
      {
        key: "oem-pl-management",
        name: "OEM & PL Management",
        icon: "assets/icons/oem.png",
        quote: "Bring your brand to life",
        content: [
          "We manage every step of your private label project: from product formulation and flavor adjustment to packaging design, minimum order quantities, labeling compliance, and delivery.",
          "Whether you’re launching a new snack brand, a line of beverages, or household products, we act as your project manager and trade partner, ensuring your product is both export-compliant and market-ready.",
          "Flexible, responsive, and always confidential — our team helps you build your brand, not just sell a product.",
          "⭐ Our Added Value: We simplify complexity by offering turnkey private label solutions with creative support, technical coordination, and flexible manufacturing partnerships tailored to your brand strategy."
        ]
      },
      {
        key: "quality-logistics",
        name: "Quality & Logistics Coordination",
        icon: "assets/icons/logistics.png",
        quote: "No surprises, no delays — just reliable, well-managed execution",
        content: [
          "ALLGLOB oversees the production, packaging, and export logistics of your goods from the factory to the port.",
          "We act as your eyes and hands on the ground, ensuring quality checks, respecting timelines, and coordinating with suppliers, transporters, and forwarders.",
          "Our job is to eliminate surprises and keep you updated at every step; so you can focus on your market while we manage your supply chain with care and precision.",
          "⭐ Our Added Value: We ensure real-time oversight, proactive communication, and end-to-end quality assurance — turning local operations into a smooth global delivery experience."
        ]
      }
    ]
  },
  {
    key: "training-consulting-services",
    name: "Training & Consulting Services",
    items: [
      {
        key: "export-readiness",
        name: "Export Readiness Assessment",
        icon: "assets/icons/readiness.png",
        quote: "Is your business ready for export ?",
        content: [
          "Before entering international markets, it’s essential to evaluate your product, internal structure, and compliance level.",
          "With our Export Readiness Assessment, we help you analyze your strengths, identify gaps, and define the necessary steps to prepare for export.",
          "This includes evaluating packaging, certifications, pricing strategy, production capacity, and logistics capability — all summarized in a clear roadmap to export.",
          "⭐ Our Added Value: We don’t give generic advice ; we offer customized assessments and actionable strategies tailored to your factory’s reality and target market."
        ]
      }
      ,
      {
        key: "training-trade",
        name: "Training in International Trade",
        icon: "assets/icons/training-inter.png",
        quote: "We train you to trade like a pro.",
        content: [
          "We provide tailor-made training sessions and workshops covering the essentials of international trade. Whether you're a beginner or need advanced coaching, we cover topics like:",
          "• Export procedures & documentation",
          "• Choosing the right Incoterms",
          "• Building your export pricing",
          "• Customs clearance & logistics",
          "• Trade fair preparation & B2B negotiation",
          "Our training can be delivered on-site, online, or through partner programs and is adapted to your product category and target region.",
          "⭐ Our Added Value: Our trainings are led by field experts with hands-on experience — not just theory. We blend real-world case studies with practical tools your team can apply immediately."
        ]
      }
      ,
      {
        key: "market-matching",
        name: "Market Intelligence & Business Matching",
        icon: "assets/icons/market-intel.png",
        quote: "We connect local producers with global demand.",
        content: [
          "With our Market Intelligence & Business Matching service, we help you identify real export opportunities based on demand trends, competitor analysis, and target market insights.",
          "We also leverage our international network to connect you with potential buyers, distributors, or importers looking for your type of product — whether in West Africa, the Gulf, or Europe.",
          "This service includes:",
          "• Market overview reports",
          "• Country-specific recommendations",
          "• Lead generation & matchmaking with verified buyers",
          "⭐ Our Added Value: We don’t just send reports, we turn insights into introductions. Our local presence and sector focus ensure relevant, actionable, and timely connections."
        ]
      }
      
    ]
  }
];

// === Render ===
const category = new URLSearchParams(location.search).get('category') || 'export-management';

const title = document.getElementById('category-title');
const grid = document.getElementById('service-grid');
const content = document.getElementById('service-content');

title.textContent = "";
grid.innerHTML = "";
content.innerHTML = "";

// find parent or child
let parent = data.find(d => d.key === category);
let child = null;

if (!parent) {
  for (const section of data) {
    const match = section.items.find(item => item.key === category);
    if (match) {
      parent = section;
      child = match;
      break;
    }
  }
}

// if parent only — show grid
if (parent && !child) {
  title.textContent = parent.name;
  grid.style.display = "grid";
  content.style.display = "none";

  parent.items.forEach(item => {
    const card = document.createElement('div');
    card.className = "service-card";
    card.innerHTML = `
      <img style="max-width: 80%" src="${item.icon}" alt="${item.name}">
      <p>${item.name}</p>
    `;
    card.onclick = () => location.href = `services.html?category=${item.key}`;
    grid.appendChild(card);
  });
}

// if child — show content
if (child) {
  title.textContent = child.name;
  grid.style.display = "none";
  content.style.display = "block";
  content.innerHTML = `
  <blockquote>${child.quote}</blockquote>
  ${child.content.map(paragraph => `<p>${paragraph}</p>`).join('')}
`;
}

// fallback
if (!parent) {
  title.textContent = "Not Found";
  grid.textContent = "";
  content.textContent = "";
}
