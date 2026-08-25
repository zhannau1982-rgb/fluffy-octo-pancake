// 1. Деректер массиві (Мәзір)
const menuData = [
  { id: 1, name: "Бәліш (Пирожок)", price: 150 },
  { id: 2, name: "Самса", price: 250 },
  { id: 3, name: "Шырын (Сок)", price: 200 },
  { id: 4, name: "Компот", price: 100 }
];

// LocalStorage-тен себетті жүктеу немесе бос массив құру
let cart = JSON.parse(localStorage.getItem('canteenCart')) || [];

// 2. Мәзірді экранға шығару функциясы
function renderMenu() {
  const menuContainer = document.getElementById('menu-items');
  menuContainer.innerHTML = '';
  
  menuData.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>${item.name}</h3>
      <p>${item.price} ₸</p>
      <button onclick="addToCart(${item.id})">Қосу</button>
    `;
    menuContainer.appendChild(card);
  });
}

// 3. Себетке тауар қосу
function addToCart(id) {
  const selectedItem = menuData.find(product => product.id === id);
  cart.push(selectedItem);
  updateCart();
}

// 4. Себетті жаңарту және LocalStorage-ке сақтау
function updateCart() {
  const cartList = document.getElementById('cart-list');
  const totalPriceElement = document.getElementById('total-price');
  
  cartList.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement('li');
    li.textContent = `${item.name} - ${item.price} ₸`;
    cartList.appendChild(li);
  });

  totalPriceElement.textContent = total;
  
  // LocalStorage сақтау
  localStorage.setItem('canteenCart', JSON.stringify(cart));
}

// 5. Себетті тазалау
function clearCart() {
  cart = [];
  localStorage.removeItem('canteenCart');
  updateCart();
}

// Бет жүктелгенде іске қосылатын функциялар
renderMenu();
updateCart();