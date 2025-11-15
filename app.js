/* app.js - Single-file app for assignment demo */
const app = document.getElementById('app');
const navLinks = document.querySelectorAll('.main-nav a');

const sampleProducts = [
  { id: 1, name: 'Smartphone Model A', price: 12999 },
  { id: 2, name: 'Wireless Headphones', price: 2499 },
  { id: 3, name: 'Smart Light Kit', price: 999 },
  { id: 4, name: 'Robotics Starter Kit', price: 5999 }
];

/* Utilities */
const qs = sel => document.querySelector(sel);
const qsa = sel => document.querySelectorAll(sel);

function save(key, value){ localStorage.setItem(key, JSON.stringify(value)); }
function load(key, fallback = null){
  const v = localStorage.getItem(key);
  return v ? JSON.parse(v) : fallback;
}

/* Initialize storage if empty */
if (!load('users')) save('users', []); // registered users
if (!load('orders')) save('orders', []); // orders
if (!load('wishlist')) save('wishlist', []); // wishlist product ids
if (!load('reviews')) save('reviews', []); // comments/reviews
if (!load('reports')) save('reports', []);
if (!load('customerCare')) save('customerCare', []);

/* Simple Router */
function route(name){
  navLinks.forEach(a => a.classList.toggle('active', a.dataset.route === name));
  if(name === 'home') renderHome();
  else if(name === 'products') renderProducts();
  else if(name === 'about') renderAbout();
  else if(name === 'contact') renderContact();
  else if(name === 'account') renderAccount();
  else renderHome();
}

/* Render Functions */
function renderHome(){
  app.innerHTML = `
    <section class="card">
      <div class="section-header"><h2>Welcome to E-Shop (Assignment)</h2><div class="meta">Demo store — Student: Rohan</div></div>
      <p>This is a simplified e-commerce portal demonstrating navigation, validation, Orders, Wishlist, Reviews, Customer Care and reporting options.</p>
    </section>
    <section style="margin-top:16px">
      <div class="section-header"><h3>Featured Products</h3><a class="btn" id="view-products">View All Products</a></div>
      <div class="grid" id="featured"></div>
    </section>
  `;
  const grid = qs('#featured');
  sampleProducts.slice(0,3).forEach(p => {
    const el = document.createElement('div'); el.className = 'card';
    el.innerHTML = `<h3>${p.name}</h3><p>Price: ₹${p.price}</p><div style="margin-top:8px"><button class="btn add-wishlist" data-id="${p.id}">Add to Wishlist</button> <button class="btn secondary add-order" data-id="${p.id}">Buy</button></div>`;
    grid.appendChild(el);
  });
  qs('#view-products').addEventListener('click', () => route('products'));
  qsa('.add-wishlist').forEach(b => b.addEventListener('click', e => {
    const id = Number(e.currentTarget.dataset.id);
    const wl = load('wishlist', []);
    if(!wl.includes(id)){ wl.push(id); save('wishlist', wl); alert('Added to Wishlist'); } else alert('Already in Wishlist');
  }));
  qsa('.add-order').forEach(b => b.addEventListener('click', e => {
    const id = Number(e.currentTarget.dataset.id);
    const orders = load('orders', []);
    orders.push({ id: Date.now(), productId: id, date: new Date().toLocaleString()});
    save('orders', orders);
    alert('Order placed (demo) — check Orders page in Account');
  }));
}

function renderProducts(){
  app.innerHTML = `
    <section class="card">
      <div class="section-header"><h2>Products</h2><div class="meta">Browse & Add to wishlist / Buy</div></div>
      <div class="grid" id="product-grid"></div>
    </section>
    <section style="margin-top:16px" class="card">
      <h3>Reviews & Comments</h3>
      <div id="reviews-list"></div>
      <form id="review-form" style="margin-top:12px">
        <div class="form-row"><label>Your name</label><input type="text" id="rev-name" required></div>
        <div class="form-row"><label>Product (id)</label><select id="rev-prod"></select></div>
        <div class="form-row"><label>Comment</label><textarea id="rev-text" rows="3" required></textarea></div>
        <button class="btn" type="submit">Post Review</button>
      </form>
    </section>
  `;
  const pg = qs('#product-grid');
  sampleProducts.forEach(p => {
    const d = document.createElement('div'); d.className='card';
    d.innerHTML = `<h3>${p.name}</h3><p>₹${p.price}</p>
      <div style="margin-top:8px">
        <button class="btn add-wishlist" data-id="${p.id}">Wishlist</button>
        <button class="btn secondary add-order" data-id="${p.id}">Buy</button>
      </div>`;
    pg.appendChild(d);
  });
  // reviews area
  const sel = qs('#rev-prod');
  sampleProducts.forEach(p => sel.innerHTML += `<option value="${p.id}">${p.id} — ${p.name}</option>`);
  renderReviews();
  document.getElementById('review-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = qs('#rev-name').value.trim();
    const pid = Number(qs('#rev-prod').value);
    const text = qs('#rev-text').value.trim();
    if(!name || !text){ alert('Complete the form'); return; }
    const reviews = load('reviews', []);
    reviews.push({ id: Date.now(), name, pid, text, date: new Date().toLocaleString()});
    save('reviews', reviews);
    qs('#rev-name').value=''; qs('#rev-text').value='';
    renderReviews();
  });
  qsa('.add-wishlist').forEach(b => b.addEventListener('click', e => {
    const id = Number(e.currentTarget.dataset.id);
    const wl = load('wishlist', []);
    if(!wl.includes(id)){ wl.push(id); save('wishlist', wl); alert('Added to Wishlist'); } else alert('Already in Wishlist');
  }));
  qsa('.add-order').forEach(b => b.addEventListener('click', e => {
    const id = Number(e.currentTarget.dataset.id);
    const orders = load('orders', []);
    orders.push({ id: Date.now(), productId: id, date: new Date().toLocaleString()});
    save('orders', orders);
    alert('Order placed (demo)');
  }));
}

function renderReviews(){
  const reviews = load('reviews', []);
  const node = qs('#reviews-list');
  if(!node) return;
  node.innerHTML = reviews.length ? reviews.map(r=>{
    const prod = sampleProducts.find(p=>p.id===r.pid);
    return `<div class="card" style="margin-bottom:8px"><strong>${r.name}</strong> <span class="meta">on ${prod ? prod.name : 'Product'}</span><p>${r.text}</p><small class="meta">${r.date}</small></div>`;
  }).join('') : '<p class="meta">No reviews yet. Be the first to comment.</p>';
}

function renderAbout(){
  app.innerHTML = `
    <section class="card">
      <h2>About Us</h2>
      <p>This is a demo e-commerce portal built for Assignment 3, showing UI features and input validation using HTML/CSS/JS only (no server).</p>
    </section>
  `;
}

function renderContact(){
  app.innerHTML = `
    <section class="card">
      <h2>Contact Us / Customer Care</h2>
      <p class="meta">Use the form below to contact customer care or file a report.</p>
      <form id="contact-form" style="margin-top:12px">
        <div class="form-row"><label>Name</label><input type="text" id="cc-name" required></div>
        <div class="form-row"><label>Email</label><input type="email" id="cc-email" required></div>
        <div class="form-row"><label>Type</label><select id="cc-type"><option>General Question</option><option>Order Issue</option><option>Return Request</option><option>Report Product</option></select></div>
        <div class="form-row"><label>Message</label><textarea id="cc-msg" rows="4" required></textarea></div>
        <button class="btn" type="submit">Send to Customer Care</button>
      </form>

      <section style="margin-top:16px">
        <h3>Submitted Reports / Customer Care Items</h3>
        <div id="cc-list"></div>
      </section>
    </section>
  `;
  document.getElementById('contact-form').addEventListener('submit', e=>{
    e.preventDefault();
    const name = qs('#cc-name').value.trim();
    const email = qs('#cc-email').value.trim();
    const type = qs('#cc-type').value;
    const msg = qs('#cc-msg').value.trim();
    if(!name || !email || !msg){ alert('Complete the form'); return; }
    const arr = load('customerCare', []);
    arr.push({ id: Date.now(), name, email, type, msg, date: new Date().toLocaleString()});
    save('customerCare', arr);
    qs('#cc-name').value=''; qs('#cc-email').value=''; qs('#cc-msg').value='';
    renderCustomerCare();
  });
  renderCustomerCare();
}

function renderCustomerCare(){
  const list = load('customerCare', []);
  const node = qs('#cc-list');
  if(!node) return;
  node.innerHTML = list.length ? list.map(i=>`
    <div class="card" style="margin-bottom:8px">
      <strong>${i.name}</strong> <small class="meta">${i.type} — ${i.date}</small>
      <p>${i.msg}</p>
      <small class="meta">${i.email}</small>
    </div>
  `).join('') : '<p class="meta">No messages yet.</p>';
}

function renderAccount(){
  app.innerHTML = `
    <section class="card">
      <div class="section-header">
        <h2>Account</h2>
        <div class="meta">Register or Login (validation demo)</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <div class="card">
          <h3>Register</h3>
          <form id="reg-form">
            <div class="form-row"><label>Full Name</label><input type="text" id="reg-name" required></div>
            <div class="form-row"><label>Email</label><input type="email" id="reg-email" required></div>
            <div class="form-row"><label>Password</label><input type="password" id="reg-pass" required></div>
            <div class="form-row"><label>Confirm Password</label><input type="password" id="reg-pass2" required></div>
            <button class="btn" type="submit">Register</button>
          </form>
        </div>

        <div class="card">
          <h3>Login</h3>
          <form id="login-form">
            <div class="form-row"><label>Email</label><input type="email" id="login-email" required></div>
            <div class="form-row"><label>Password</label><input type="password" id="login-pass" required></div>
            <button class="btn" type="submit">Login</button>
          </form>

          <div style="margin-top:12px">
            <h4>Your Wishlist</h4>
            <div id="wl-list"></div>
            <h4 style="margin-top:12px">Your Orders</h4>
            <div id="orders-list"></div>
          </div>
        </div>
      </div>
    </section>
  `;
  // Validation and handlers
  document.getElementById('reg-form').addEventListener('submit', e=>{
    e.preventDefault();
    const name = qs('#reg-name').value.trim();
    const email = qs('#reg-email').value.trim();
    const pass = qs('#reg-pass').value;
    const pass2 = qs('#reg-pass2').value;
    if(!name || !email || !pass || !pass2){ alert('Complete all fields'); return;}
    // email pattern
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRe.test(email)){ alert('Invalid email'); return; }
    // password strength: min 6, has number
    if(pass.length < 6 || !/\d/.test(pass)){ alert('Password must be 6+ chars and include a number'); return; }
    if(pass !== pass2){ alert('Passwords do not match'); return; }
    const users = load('users', []);
    if(users.some(u=>u.email===email)){ alert('Email already registered'); return; }
    users.push({ id: Date.now(), name, email, pass });
    save('users', users);
    alert('Registered successfully. Now login from the login form.');
    e.target.reset();
  });

  document.getElementById('login-form').addEventListener('submit', e=>{
    e.preventDefault();
    const email = qs('#login-email').value.trim();
    const pass = qs('#login-pass').value;
    const users = load('users', []);
    const user = users.find(u=>u.email===email && u.pass===pass);
    if(!user){ alert('Invalid credentials (demo)'); return; }
    alert('Login successful (demo). Loading your Orders & Wishlist.');
    renderWishlist();
    renderOrders();
  });

  renderWishlist();
  renderOrders();
}

function renderWishlist(){
  const wl = load('wishlist', []);
  const node = qs('#wl-list');
  if(!node) return;
  if(wl.length === 0) { node.innerHTML = '<p class="meta">Wishlist empty.</p>'; return; }
  node.innerHTML = wl.map(id => {
    const p = sampleProducts.find(pp=>pp.id===id) || {name:'Unknown'};
    return `<div class="list"><div>${p.name}</div><div><small class="meta">₹${p.price ?? ''}</small></div></div>`;
  }).join('');
}

function renderOrders(){
  const orders = load('orders', []);
  const node = qs('#orders-list');
  if(!node) return;
  if(orders.length === 0){ node.innerHTML = '<p class="meta">No orders yet.</p>'; return; }
  node.innerHTML = orders.map(o => {
    const p = sampleProducts.find(pp=>pp.id===o.productId) || {name:'Unknown'};
    return `<div class="list"><div>${p.name} <small class="meta">(${p.id})</small></div><div class="meta">${o.date}</div></div>`;
  }).join('');
}

/* Init: attach nav handlers and default route */
navLinks.forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  route(a.dataset.route);
}));
route('home'); // default
