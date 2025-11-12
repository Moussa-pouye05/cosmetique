 //cart
 let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
 let total = 0
 let itemCount = 0
 
 function updateLocalStorage() {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
 }
 function addToCart(product) {
   const name = product.querySelector(".nom").textContent
   const priceText = product.querySelector(".price").textContent
   const price = parseFloat(priceText.replace('$', ''));
   const imageSrc = product.querySelector(".produit-image").src;
    const existingItem = cartItems.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({
            name,
            price, 
            image:imageSrc, 
            quantity: 1
           });
    }
    updateLocalStorage();
    // calculateTotal();
    updateCardDisplay();
 }
 function updateCardDisplay(){
  const cartList = document.getElementById('cart-item');
  const totalElement = document.getElementById('total-price');
  const countElement = document.getElementById('cart-count');

    cartList.innerHTML = '';
    total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

    cartItems.forEach(item => {
      const li = document.createElement('li');
      li.classList = 'cart-item';
      li.innerHTML = `
          <img src="${item.image}" alt="${item.name}" class="cart-item-image">
          <div class="cart-item-details">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-price">${item.price} X ${item.quantity}</div>
          </div>
          <div class="quantity-controls">
              <button onclick="changeQuantity('${item.name}', -1)">-</button>
              <button onclick="changeQuantity('${item.name}', 1)">+</button>
          </div>
          <button class="remove" onclick="removeItem('${item.name}')">X</button>
      `;
      cartList.appendChild(li);
    })
    totalElement.textContent = total.toFixed(2);
    countElement.textContent = itemCount;
    console.log(itemCount);
    
 }

 
 
 cartIcon = document.querySelector('.cart-icon');
 cartModel = document.querySelector('.cart-model');
 closeCart = document.querySelector('#close-cart');

 cartIcon.onclick = () => {
    cartModel.classList.add('cart-open');
 }
 closeCart.onclick = () => {
    cartModel.classList.remove('cart-open');
 }
 
 const swiper = new Swiper('.swiper', {
    slidesPerView: 3, // 👉 3 images visibles
    spaceBetween: 20, 
    loop: true, // défilement infini
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
     breakpoints: {
        0: { slidesPerView: 1 },    // mobile
        768: { slidesPerView: 2 },  // tablette
        1024: { slidesPerView: 3 }, // desktop
      },
    autoplay: {
      delay: 2500, // temps entre slides
      disableOnInteraction: false,
    },
    // effect: 'slide', // ou "fade", "cube", "coverflow"
  });