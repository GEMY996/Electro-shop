const mobileMenuIcon = document.querySelector('.mobile-menu-icon')
const mobileMenu = document.querySelector('.mobile-menu')
const box = document.querySelector('.box')
const searchInput = document.getElementById('searchInput')
const searchbtn = document.querySelector('.fa-solid.fa-magnifying-glass')
const catContainer = document.querySelectorAll('.cat-container button')
const cartCount = document.getElementById('cartCount')
const alert = document.querySelector('.alert')
const alertProName = document.querySelector('.alert-pro-name')
const alertIcon = document.querySelector('.alert-icon')

let cart = JSON.parse(localStorage.getItem('cart')) || []


 




//mobile-menue
mobileMenuIcon.addEventListener('click' , function(e){
    
    
    mobileMenu.classList.toggle('active')
    
    mobileMenu.onclick = function(e){
        e.target.classList.toggle('active')
        
    }
})

//inject-products

const Products = [
    {
        ProImage : "images/laptops/DellPrecisionEdge.png",
        ProName : "Dell Precision Edge",
        ProCategory : "laptops",
        ProPrice : {
            old : 8000,
            new : 6500
        },
        amount : 1
    },
    {
        ProImage : "images/headphones/EchoHorizon.png",
        ProName : "Echo Horizon",
        ProCategory : "headphones",
        ProPrice : {
            old : 800,
            new : 500
        },
        amount : 1
    },
    {
        ProImage : "images/cameras/AzureVisionX.png",
        ProName : "Azure Vision X",
        ProCategory : "cameras",
        ProPrice : {
            old : 5500,
            new : 4700
        },
        amount : 1
    },
    {
        ProImage : "images/phones/SamsungGalaxyZenith.png",
        ProName : "Samsung Galaxy Zenith",
        ProCategory : "phones",
        ProPrice : {
            old : 8000,
            new : 6800
        },
        amount : 1
    },
    {
        ProImage : "images/laptops/HPAuraProBook.png",
        ProName : "HP Aura ProBook",
        ProCategory : "laptops",
        ProPrice : {
            old : 12000,
            new : 10000
        },
        amount : 1
    },
    {
        ProImage : "images/headphones/RogueAudioPro.png",
        ProName : "RogueAudio Pro",
        ProCategory : "headphones",
        ProPrice : {
            old : 1100,
            new : 950
        },
        amount : 1
    },
    {
        ProImage : "images/laptops/MacBookObsidianStealth.png",
        ProName : "MacBook Obsidian Stealth",
        ProCategory : "laptops",
        ProPrice : {
            old : 20000,
            new : 18000
        },
        amount : 1
    },
    {
        ProImage : "images/phones/PixelAuraFlow.png",
        ProName : "Pixel Aura Flow",
        ProCategory : "phones",
        ProPrice : {
            old : 9000,
            new : 7800
        },
        amount : 1
    },
    {
        ProImage : "images/headphones/LuminaClarity.png",
        ProName : "Lumina Clarity",
        ProCategory : "headphones",
        ProPrice : {
            old : 800,
            new : 500
        },
        amount : 1
    },
    {
        ProImage : "images/laptops/AlienwareQuantumCore.png",
        ProName : "Alienware Quantum Core",
        ProCategory : "laptops",
        ProPrice : {
            old : 7000,
            new : 5500
        },
        amount : 1
    },
    {
        ProImage : "images/cameras/AuroraGoldPro.png",
        ProName : "Aurora Gold Pro",
        ProCategory : "cameras",
        ProPrice : {
            old : 4500,
            new : 3700
        },
        amount : 1
    },
    {
        ProImage : "images/phones/HuaweiNovaPrism.png",
        ProName : "Huawei Nova Prism",
        ProCategory : "phones",
        ProPrice : {
            old : 6300,
            new : 5800
        },
        amount : 1
    },
    {
        ProImage : "images/headphones/VortexBlazeGaming.png",
        ProName : "VortexBlazeGaming",
        ProCategory : "headphones",
        ProPrice : {
            old : 1500,
            new : 1250
        },
        amount : 1
    },
    {
        ProImage : "images/laptops/ROGZenithBlaze.png",
        ProName : "ROG Zenith Blaze",
        ProCategory : "laptops",
        ProPrice : {
            old : 11000,
            new : 9000
        },
        amount : 1
    },
    {
        ProImage : "images/cameras/PhantomLux5000.png",
        ProName : "Phantom Lux 5000",
        ProCategory : "cameras",
        ProPrice : {
            old : 5000,
            new : 3500
        },
        amount : 1
    },
    {
        ProImage : "images/phones/iPhoneOnyxPro.png",
        ProName : "iPhone Onyx Pro",
        ProCategory : "phones",
        ProPrice : {
            old : 10000,
            new : 8500
        },
        amount : 1
    },
    {
        ProImage : "images/headphones/QuantumPulseX.png",
        ProName : "Quantum PulseX",
        ProCategory : "headphones",
        ProPrice : {
            old : 1000,
            new : 850
        },
        amount : 1
    },
]

for(let i = 0 ; i < Products.length ; i++){

    box.innerHTML += `
    <div class="card">

          <div class="card-img">
            <img src=${Products[i].ProImage} alt="Pro-img">
          </div>

          <div class="card-body">
            
            <span class="card-title">
            ${Products[i].ProName}
            </span>

            <div class="pro-cat">
            ${Products[i].ProCategory}
            </div>

            <div class="pro-price">
              
              <div class="old-price">
                <del>$${Products[i].ProPrice.old}</del>
              </div>

              <div class="new-price">
                ${Products[i].ProPrice.new}$
              </div>

            </div>

            <div class="pro-rate">

              <span>(14 reviews)</span>

              <div class="stars">
                <i class="fa-regular fa-star"></i>
                <i class="fa-regular fa-star"></i>
                <i class="fa-regular fa-star"></i>
                <i class="fa-regular fa-star"></i>
                <i class="fa-regular fa-star"></i>
              </div>

            </div>

          </div>

          <div class="card-actions">

            <div class="addToCart">
              <button onclick = 'addToCart(${i})'>

                <i class="fa-solid fa-cart-plus"></i>

              </button>
            </div>

            <div class="addToWishList">

              <button>
                <i class="fa-solid fa-heart"></i>
              </button>

            </div>

            <div class="cardDetails">
              <button>
                <i class="fa-solid fa-eye"></i>
              </button>
            </div>

          </div>

        </div>
    `
}

// ----- cruds------//

// ------products-search-----//

searchInput.onkeyup = function(){

  let item = ''

  for(let i = 0 ; i < Products.length ; i++){
    console.log(true);
    
    if(Products[i].ProName.toLocaleLowerCase().includes(this.value.toLocaleLowerCase())){
      item += `
    <div class="card">

          <div class="card-img">
            <img src=${Products[i].ProImage} alt="Pro-img">
          </div>

          <div class="card-body">
            
            <span class="card-title">
            ${Products[i].ProName}
            </span>

            <div class="pro-cat">
            ${Products[i].ProCategory}
            </div>

            <div class="pro-price">
              
              <div class="old-price">
                <del>$${Products[i].ProPrice.old}</del>
              </div>

              <div class="new-price">
                ${Products[i].ProPrice.new}$
              </div>

            </div>

            <div class="pro-rate">

              <span>(14 reviews)</span>

              <div class="stars">
                <i class="fa-regular fa-star"></i>
                <i class="fa-regular fa-star"></i>
                <i class="fa-regular fa-star"></i>
                <i class="fa-regular fa-star"></i>
                <i class="fa-regular fa-star"></i>
              </div>

            </div>

          </div>

          <div class="card-actions">

            <div class="addToCart">
              <button onclick = 'addToCart(${i})'>

                <i class="fa-solid fa-cart-plus"></i>

              </button>
            </div>

            <div class="addToWishList">

              <button>
                <i class="fa-solid fa-heart"></i>
              </button>

            </div>

            <div class="cardDetails">
              <button>
                <i class="fa-solid fa-eye"></i>
              </button>
            </div>

          </div>

        </div>
    `
    }
  
}

box.innerHTML = item

}

// --------categories-sort---------//

catContainer.forEach(function(e){
  e.onclick = function(){
    catContainer.forEach(function(e){
      e.classList.remove('active')
      
    })
    // console.log(this);

    let cat = this.innerHTML
    
    console.log(cat);
    
    this.classList.add('active')
    sortByCategory(cat)
  }
  
})

function sortByCategory(cat){
  let item = ''

  if(cat == 'All'){
    for(let i = 0 ; i < Products.length ; i++){

      item += `
      <div class="card">
  
            <div class="card-img">
              <img src=${Products[i].ProImage} alt="Pro-img">
            </div>
  
            <div class="card-body">
              
              <span class="card-title">
              ${Products[i].ProName}
              </span>
  
              <div class="pro-cat">
              ${Products[i].ProCategory}
              </div>
  
              <div class="pro-price">
                
                <div class="old-price">
                  <del>$${Products[i].ProPrice.old}</del>
                </div>
  
                <div class="new-price">
                  ${Products[i].ProPrice.new}$
                </div>
  
              </div>
  
              <div class="pro-rate">
  
                <span>(14 reviews)</span>
  
                <div class="stars">
                  <i class="fa-regular fa-star"></i>
                  <i class="fa-regular fa-star"></i>
                  <i class="fa-regular fa-star"></i>
                  <i class="fa-regular fa-star"></i>
                  <i class="fa-regular fa-star"></i>
                </div>
  
              </div>
  
            </div>
  
            <div class="card-actions">
  
              <div class="addToCart">
                <button onclick = 'addToCart(${i})'>
  
                  <i class="fa-solid fa-cart-plus"></i>
  
                </button>
              </div>
  
              <div class="addToWishList">
  
                <button>
                  <i class="fa-solid fa-heart"></i>
                </button>
  
              </div>
  
              <div class="cardDetails">
                <button>
                  <i class="fa-solid fa-eye"></i>
                </button>
              </div>
  
            </div>
  
          </div>
      `
  }
  }else{
    for(let i = 0 ; i < Products.length ; i++){
      
      if(Products[i].ProCategory.toLocaleLowerCase() == cat.toLocaleLowerCase()){
        item += `
      <div class="card">
  
            <div class="card-img">
              <img src=${Products[i].ProImage} alt="Pro-img">
            </div>
  
            <div class="card-body">
              
              <span class="card-title">
              ${Products[i].ProName}
              </span>
  
              <div class="pro-cat">
              ${Products[i].ProCategory}
              </div>
  
              <div class="pro-price">
                
                <div class="old-price">
                  <del>$${Products[i].ProPrice.old}</del>
                </div>
  
                <div class="new-price">
                  ${Products[i].ProPrice.new}$
                </div>
  
              </div>
  
              <div class="pro-rate">
  
                <span>(14 reviews)</span>
  
                <div class="stars">
                  <i class="fa-regular fa-star"></i>
                  <i class="fa-regular fa-star"></i>
                  <i class="fa-regular fa-star"></i>
                  <i class="fa-regular fa-star"></i>
                  <i class="fa-regular fa-star"></i>
                </div>
  
              </div>
  
            </div>
  
            <div class="card-actions">
  
              <div class="addToCart">
                <button onclick = 'addToCart(${i})'>
  
                  <i class="fa-solid fa-cart-plus"></i>
  
                </button>
              </div>
  
              <div class="addToWishList">
  
                <button>
                  <i class="fa-solid fa-heart"></i>
                </button>
  
              </div>
  
              <div class="cardDetails">
                <button>
                  <i class="fa-solid fa-eye"></i>
                </button>
              </div>
  
            </div>
  
          </div>
      `
      }
    
  }
  }


box.innerHTML = item
}


//-----add-to-cart------//
function addToCart(index){

  
  
  if(cart.length < 1){
    cart.push(Products[index])
  
    localStorage.setItem('cart' , JSON.stringify(cart))
  
    amountHandler()
  
    alertProName.innerHTML = `
    <span class="text-white">(${Products[index].ProName})</span> has been successfully added to your cart.
    `
  
    alertIcon.classList.remove('danger')
    alert.classList.add('active')
  
    setTimeout(()=>{
      alert.classList.remove('active')
    } , 500)
  }else{
    const check = cart.find(e => e.ProName === Products[index].ProName)

    if(!check){
      cart.push(Products[index])
  
    localStorage.setItem('cart' , JSON.stringify(cart))
  
    amountHandler()
  
    alertProName.innerHTML = `
    <span class="text-white">(${Products[index].ProName})</span> has been successfully added to your cart.
    `
  
    alertIcon.classList.remove('danger')
    alert.classList.add('active')
  
    setTimeout(()=>{
      alert.classList.remove('active')
    } , 2000)
    }else{
      alertProName.innerHTML = `
    <span class="text-white">(${Products[index].ProName})</span> is already added to your cart.
    `
  
    alertIcon.classList.add('danger')
    alert.classList.add('active')
  
    setTimeout(()=>{
      alert.classList.remove('active')
    } , 2000)
    }
    
  }
  

  

    
  
  

}

//----amount-handler-----//
function amountHandler(){
  cartCount.innerHTML = cart.length
}

amountHandler()




