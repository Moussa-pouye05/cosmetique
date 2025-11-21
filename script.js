  const menu = document.getElementById("menu")
  const close = document.getElementById("close")
  const navBar = document.querySelector(".nav-bar")
  menu.onclick = () =>{
   navBar.classList.add("open-navBar")
   menu.style.display = "none"
   close.style.display = "block"
  }
  close.onclick = () =>{
    navBar.classList.remove("open-navBar")
    close.style.display = "none"
    menu.style.display = "block"
  }

 //cart
 let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
 let total = 0
 let itemCount = 0
 
 function removeItem(name){
   cartItems = cartItems.filter((item) => item.name !== name)
  updateLocalStorage()
  updateCardDisplay()
 }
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
    updateCardDisplay();
    animateAddToCard(product)
 }
 function animateAddToCard(element){
  const carts = document.getElementById("carts");
  const cartRect = carts.getBoundingClientRect();
  const rect = element.getBoundingClientRect();

  const flyingItem = document.createElement('div')
  flyingItem.className = 'flying-item'
  flyingItem.style.cssText = `
    position: fixed;
    z-index: 1000;
    width: 150px;
    height: 150px;
    background-image: url(${element.querySelector(".produit-image").src});
    background-size: cover;
    border-radius: 50%;
    left:${rect.left}px ;
    top:${rect.top}px ;
    transition: all .6s ease-in-out;
    pointer-events: none;
  `;
  document.body.appendChild(flyingItem);

  //animation de declenchement
  setTimeout(() =>{
    flyingItem.style.transform = "scale(0.5)";
    flyingItem.style.left = `${cartRect.left + cartRect.width / 2 - 50}px`;
    flyingItem.style.top = `${cartRect.top + cartRect.height / 2 - 100}px`;
    flyingItem.style.opacity = "0"
  },50)
 }
 //supprimer apres la fin de l'animation
 setTimeout(()=>{
  flyingItem.remove()
 },1200)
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
          <button class="remove-item" onclick="removeItem('${item.name}')">X</button>
      `;
      cartList.appendChild(li);
    })
    totalElement.textContent = total.toFixed(2);
    countElement.textContent = itemCount;
    console.log(itemCount);
    
 }
  
 //fonction pour changer la quantite
 function changeQuantity(name,delta){
  const item = cartItems.find((item) => item.name === name)
  if(item){
    item.quantity +=delta
    if(item.quantity <= 0){
      removeItem(name)
    }else{
      updateLocalStorage()
      updateCardDisplay()
    }
  }
 }
 //charger la carte lors de l'actualisation de la page cad ne pas mettre a 0 le itemCount
 window.onload = function(){
  updateCardDisplay()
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
        300: { slidesPerView: 1 },    // mobile
        400: { slidesPerView: 1 },    // mobile
        768: { slidesPerView: 2 },  // tablette
        1024: { slidesPerView: 3 }, // desktop
      },
    autoplay: {
      delay: 2500, // temps entre slides
      disableOnInteraction: false,
    },
    // effect: 'slide', // ou "fade", "cube", "coverflow"
  });