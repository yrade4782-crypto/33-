const PHONE = '201012526379';
const KEY = 'jory-products-v2';
const CATEGORIES = ['أطقم سرير', 'كوفرتات ومفارش', 'أطقم مربعات'];
const isAdmin = () => location.hash === '#admin';
const $ = id => document.getElementById(id);

const placeholder = icon => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="#fdf0f3"/><text x="200" y="245" font-size="130" text-anchor="middle">${icon}</text></svg>`);

let products = [
 {
  "id": 1,
  "name": "طقم سرير مشجر أزرق",
  "category": "أطقم سرير",
  "desc": "مفرش بكرانيش ومخدتين",
  "price": "",
  "image": "images/13.jpg",
  "featured": true
 },
 {
  "id": 2,
  "name": "طقم سرير مشجر بينك",
  "category": "أطقم سرير",
  "desc": "مفرش بكرانيش ومخدات بفيونكة ودانتيل",
  "price": "",
  "image": "images/11.jpg",
  "featured": true
 },
 {
  "id": 3,
  "name": "طقم سرير أخضر بورق شجر",
  "category": "أطقم سرير",
  "desc": "مفرش بكرانيش ومخدتين",
  "price": "",
  "image": "images/8.jpg",
  "featured": true
 },
 {
  "id": 4,
  "name": "طقم سرير كحلي مشجر بكرانيش",
  "category": "أطقم سرير",
  "desc": "مفرش بكرانيش ومخدات وخدادية بفيونكة",
  "price": "",
  "image": "images/1.jpg",
  "featured": false
 },
 {
  "id": 5,
  "name": "مفرش نبيتي بدانتيل",
  "category": "كوفرتات ومفارش",
  "desc": "مفرش ومخدتين بشريط دانتيل وفيونكة",
  "price": "",
  "image": "images/2.jpg",
  "featured": false
 },
 {
  "id": 6,
  "name": "طقم مربعات أخضر وبيج",
  "category": "أطقم مربعات",
  "desc": "مفرش ومخدتين",
  "price": "",
  "image": "images/3.jpg",
  "featured": false
 },
 {
  "id": 7,
  "name": "مفرش قطيفة بيج بدانتيل",
  "category": "كوفرتات ومفارش",
  "desc": "قطيفة منقوشة بحرف دانتيل عريض",
  "price": "",
  "image": "images/4.jpg",
  "featured": false
 },
 {
  "id": 8,
  "name": "طقم مربعات أحمر وبيج",
  "category": "أطقم مربعات",
  "desc": "مفرش ومخدات",
  "price": "",
  "image": "images/5.jpg",
  "featured": false
 },
 {
  "id": 9,
  "name": "مفرش مربعات موف",
  "category": "أطقم مربعات",
  "desc": "نقشة هندسية بارزة",
  "price": "",
  "image": "images/6.jpg",
  "featured": false
 },
 {
  "id": 10,
  "name": "طقم سرير مشجر موف",
  "category": "أطقم سرير",
  "desc": "مفرش بكرانيش ومخدات بفيونكة ودانتيل",
  "price": "",
  "image": "images/7.jpg",
  "featured": false
 },
 {
  "id": 11,
  "name": "طقم سرير مشجر بترولي",
  "category": "أطقم سرير",
  "desc": "مفرش بكرانيش ومخدات بفيونكة ودانتيل",
  "price": "",
  "image": "images/9.jpg",
  "featured": false
 },
 {
  "id": 12,
  "name": "طقم سرير مشجر كشمير",
  "category": "أطقم سرير",
  "desc": "مفرش بكرانيش ومخدتين",
  "price": "",
  "image": "images/10.jpg",
  "featured": false
 },
 {
  "id": 13,
  "name": "طقم سرير أخضر غامق مشجر",
  "category": "أطقم سرير",
  "desc": "مفرش بكرانيش ومخدتين",
  "price": "",
  "image": "images/12.jpg",
  "featured": false
 }
];
try {
  const saved = JSON.parse(localStorage.getItem(KEY));
  if (Array.isArray(saved)) products = saved;
} catch (e) {}

let filter = 'الكل', editing = null;

function save(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch (e) {
    alert('تعذر الحفظ. مساحة المتصفح ممتلئة أو التخزين غير متاح.');
    return false;
  }
  products = list;
  return true;
}

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

const priceText = p => p.price === '' ? 'السعر عند الطلب' : `${p.price} جنيه`;

function render() {
  $('addBtn').hidden = !isAdmin();
  $('filters').replaceChildren(...['الكل', ...CATEGORIES].map(c =>
    el('button', {textContent: c, className: c === filter ? 'active' : '', onclick: () => { filter = c; render(); }})));

  const q = $('search').value.trim();
  const list = products.filter(p => (filter === 'الكل' || p.category === filter) && p.name.includes(q));

  $('grid').replaceChildren(...list.map(p => {
    const message = encodeURIComponent(`السلام عليكم، عايزة أستفسر عن: ${p.name} (${priceText(p)})`);
    const card = el('article', {className: 'card'},
      el('img', {src: p.image, alt: p.name}),
      el('h3', {textContent: p.name}),
      el('p', {textContent: p.desc || ''}),
      el('p', {className: 'price', textContent: priceText(p)}),
      el('a', {className: 'btn small', textContent: 'استفسري على واتساب', href: `https://wa.me/${PHONE}?text=${message}`, target: '_blank', rel: 'noopener'}));
    if (p.featured) card.prepend(el('span', {className: 'badge', textContent: '★ مميز'}));
    if (isAdmin()) card.append(el('div', {className: 'row'},
      el('button', {className: 'btn ghost small', textContent: 'تعديل', onclick: () => openForm(p)}),
      el('button', {className: 'btn ghost small', textContent: 'حذف', onclick: () => {
        if (confirm(`تحذف "${p.name}"؟`) && save(products.filter(x => x.id !== p.id))) render();
      }})));
    return card;
  }));
  if (!list.length) $('grid').append(el('p', {textContent: 'مفيش منتجات مطابقة.'}));
}

function openForm(product) {
  editing = product || null;
  $('form').reset();
  $('formTitle').textContent = editing ? 'تعديل المنتج' : 'إضافة منتج';
  if (editing) {
    $('name').value = editing.name;
    $('price').value = editing.price;
    $('category').value = editing.category;
  }
  $('dialog').showModal();
}

// تصغير الصورة قبل الحفظ لتوفير المساحة
async function readImage(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 700 / Math.max(bitmap.width, bitmap.height));
  const canvas = el('canvas', {width: bitmap.width * scale, height: bitmap.height * scale});
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.8);
}

$('form').onsubmit = async e => {
  e.preventDefault();
  const name = $('name').value.trim();
  if (!name) return alert('اكتب اسم المنتج.');
  let image = editing ? editing.image : placeholder('🌸');
  try {
    if ($('image').files[0]) image = await readImage($('image').files[0]);
  } catch (err) {
    return alert('الصورة دي مش مدعومة. جرّب JPG أو PNG.');
  }
  const item = {id: editing ? editing.id : Date.now(), name, price: $('price').value, desc: editing?.desc || '', featured: editing?.featured || false, category: $('category').value, image};
  const list = editing ? products.map(p => p.id === item.id ? item : p) : [item, ...products];
  if (save(list)) { $('dialog').close(); render(); }
};

$('category').append(...CATEGORIES.map(c => el('option', {textContent: c})));
$('addBtn').onclick = () => openForm();
$('cancel').onclick = () => $('dialog').close();
$('search').oninput = render;
window.onhashchange = render;
render();
