/* ==============================
   NAVBAR BEHAVIOR
================================ */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ==============================
   SMOOTH ACTIVE NAV
================================ */
const sections = document.querySelectorAll('section[id]');
const navLinkItems = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 80) {
      current = section.getAttribute('id');
    }
  });
  navLinkItems.forEach(link => {
    link.style.background = link.getAttribute('href') === '#' + current
      ? 'var(--brown-100)' : '';
  });
});

/* ==============================
   MENU
================================ */
let currentCat = 'espresso';
const menuGrid = document.getElementById('menuGrid');
const menuTabs = document.querySelectorAll('.menu-tab');

function renderMenu(cat) {
  const items = menuData[cat] || [];
  menuGrid.innerHTML = '';
  items.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.style.animationDelay = `${i * 0.08}s`;
    card.innerHTML = `
      <div class="menu-card-img">
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
        ${item.badge ? `<span class="menu-badge">${item.badge}</span>` : ''}
      </div>
      <div class="menu-card-body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="menu-card-footer">
          <span class="menu-price">$${item.price.toFixed(2)}</span>
          <button class="menu-add-btn" onclick="addToOrder('${item.name}', ${item.price})" title="Add to order">+</button>
        </div>
      </div>
    `;
    menuGrid.appendChild(card);
  });
}

menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    menuTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentCat = tab.dataset.cat;
    renderMenu(currentCat);
  });
});

renderMenu(currentCat);

/* ==============================
   ORDER
================================ */
const orderItemsContainer = document.getElementById('orderItems');
const orderTotal = document.getElementById('orderTotal');
const orderForm = document.getElementById('orderForm');
const orderSuccess = document.getElementById('orderSuccess');

let selectedItems = [];

const allMenuItems = Object.values(menuData).flat();

function renderOrderItems() {
  orderItemsContainer.innerHTML = '';
  allMenuItems.slice(0, 12).forEach(item => {
    const div = document.createElement('div');
    div.className = 'order-item-check';
    div.dataset.name = item.name;
    div.dataset.price = item.price;
    div.innerHTML = `
      <input type="checkbox" id="oi-${item.name.replace(/\s/g,'-')}" />
      <label for="oi-${item.name.replace(/\s/g,'-')}" style="cursor:pointer;flex:1">
        ${item.name} <span style="color:var(--brown-300)">$${item.price.toFixed(2)}</span>
      </label>
    `;
    div.addEventListener('click', (e) => {
      if (e.target.tagName !== 'INPUT') {
        const cb = div.querySelector('input[type=checkbox]');
        cb.checked = !cb.checked;
      }
      const cb = div.querySelector('input[type=checkbox]');
      div.classList.toggle('selected', cb.checked);
      updateOrderTotal();
    });
    orderItemsContainer.appendChild(div);
  });
}

function updateOrderTotal() {
  let total = 0;
  document.querySelectorAll('.order-item-check.selected').forEach(div => {
    total += parseFloat(div.dataset.price);
  });
  orderTotal.textContent = '$' + total.toFixed(2);
}

function addToOrder(name, price) {
  // Scroll to order and pre-select
  document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    const items = document.querySelectorAll('.order-item-check');
    items.forEach(div => {
      if (div.dataset.name === name) {
        const cb = div.querySelector('input[type=checkbox]');
        if (!cb.checked) {
          cb.checked = true;
          div.classList.add('selected');
          updateOrderTotal();
        }
        div.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }, 800);
}

orderForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const selected = [...document.querySelectorAll('.order-item-check.selected')];
  if (selected.length === 0) {
    alert('Please select at least one item!');
    return;
  }
  orderForm.style.display = 'none';
  orderSuccess.style.display = 'block';
});

function resetOrder() {
  orderForm.style.display = 'flex';
  orderSuccess.style.display = 'none';
  orderForm.reset();
  document.querySelectorAll('.order-item-check.selected').forEach(d => {
    d.classList.remove('selected');
    d.querySelector('input').checked = false;
  });
  orderTotal.textContent = '$0.00';
}

renderOrderItems();

/* ==============================
   LEAFLET MAP
================================ */
const map = L.map('map').setView([40.7484, -73.9967], 15);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  maxZoom: 19
}).addTo(map);

const coffeeIcon = L.divIcon({
  html: `<div style="
    background: #6b3f2a;
    color: white;
    border-radius: 50% 50% 50% 0;
    transform: rotate(-45deg);
    width: 40px; height: 40px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
    box-shadow: 0 4px 12px rgba(107,63,42,0.5);
    border: 3px solid white;
  "><span style="transform:rotate(45deg)">☕</span></div>`,
  className: '',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -44]
});

L.marker([40.7484, -73.9967], { icon: coffeeIcon })
  .addTo(map)
  .bindPopup(`
    <div style="font-family:'Lato',sans-serif; padding:8px;">
      <strong style="font-size:1rem; color:#4a2c1a;">☕ Java Buzz Coffee</strong><br/>
      <span style="color:#8b7355; font-size:0.85rem;">123 Brew Street, New York, NY 10001</span><br/>
      <span style="color:#3d6b1e; font-size:0.8rem; font-weight:700;">Open Now • Closes 9 PM</span>
    </div>
  `)
  .openPopup();

/* ==============================
   BLOG
================================ */
const blogGrid = document.getElementById('blogGrid');
const blogModal = document.getElementById('blogModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

let currentFilter = 'all';
let currentBlogTitle = '';

function renderBlog(filter) {
  const filtered = filter === 'all' ? blogData : blogData.filter(p => p.category === filter);
  blogGrid.innerHTML = '';
  filtered.forEach((post, i) => {
    const card = document.createElement('div');
    card.className = 'blog-card';
    card.style.animationDelay = `${i * 0.07}s`;
    card.innerHTML = `
      <div class="blog-card-img">
        <img src="${post.img}" alt="${post.title}" loading="lazy" />
        <span class="blog-cat">${post.category}</span>
      </div>
      <div class="blog-card-body">
        <div class="blog-meta">
          <span>✍ ${post.author}</span>
          <span>📅 ${post.date}</span>
          <span>⏱ ${post.readTime}</span>
        </div>
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
        <span class="blog-read-more">Read More →</span>
      </div>
    `;
    card.addEventListener('click', () => openBlog(post));
    blogGrid.appendChild(card);
  });
}

function openBlog(post) {
  currentBlogTitle = post.title;
  modalBody.innerHTML = `
    <div style="margin-bottom:24px; border-radius:12px; overflow:hidden; height:260px;">
      <img src="${post.img}" alt="${post.title}" style="width:100%;height:100%;object-fit:cover;" />
    </div>
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:20px;font-size:0.8rem;color:#8b7355;">
      <span style="background:#f5ece0;padding:4px 12px;border-radius:50px;font-weight:700;text-transform:uppercase;">${post.category}</span>
      <span>✍ ${post.author}</span>
      <span>📅 ${post.date}</span>
      <span>⏱ ${post.readTime}</span>
    </div>
    ${post.content}
  `;
  blogModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

modalClose.addEventListener('click', closeBlog);
blogModal.addEventListener('click', (e) => {
  if (e.target === blogModal) closeBlog();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeBlog();
});

function closeBlog() {
  blogModal.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.blog-filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.blog-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderBlog(currentFilter);
  });
});

renderBlog('all');

/* ==============================
   SHARE BLOG
================================ */
function sharePost(platform) {
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent('Check out this post from Java Buzz: ' + currentBlogTitle);
  if (platform === 'twitter') {
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
  } else if (platform === 'facebook') {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
  } else if (platform === 'copy') {
    navigator.clipboard.writeText(window.location.href).then(() => {
      const btn = document.querySelector('.share-btn.copy');
      btn.textContent = '✓ Copied!';
      setTimeout(() => btn.textContent = '📋 Copy Link', 2000);
    });
  }
}

/* ==============================
   NEWSLETTER
================================ */
function subscribeNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  const btn = e.target.querySelector('button');
  btn.textContent = '✓ Subscribed!';
  btn.style.background = 'var(--green-600)';
  input.value = '';
  setTimeout(() => {
    btn.textContent = 'Subscribe';
    btn.style.background = '';
  }, 3000);
}

/* ==============================
   INTERSECTION OBSERVER ANIMATIONS
================================ */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.info-card, .feature-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
