const mobileMenuIcon = document.querySelector('.mobile-menu-icon')
const mobileMenu = document.querySelector('.mobile-menu')
const cartProducts = document.querySelector('.cart-products')
const cartCount = document.getElementById('cartCount')
const cartTotal = document.querySelector('.cart-container .user-cart .cart-info b')
const alert = document.querySelector('.alert')
const alertProName = document.querySelector('.alert-pro-name')
const yesBtn = document.querySelector('.yes-btn')
const noBtn = document.querySelector('.no-btn')

let deletedIndex 


mobileMenuIcon.addEventListener('click' , function(e){
    
    
    mobileMenu.classList.toggle('active')
    
    mobileMenu.onclick = function(e){
        e.target.classList.toggle('active')
        
    }
})

//------cart-display--------//
const cartInfo = document.querySelector('.cart-info')

let cart = JSON.parse(localStorage.getItem('cart')) || []

function displayCart(){

    let totalPrice = 0
    if(cart.length == 0){
        cartProducts.innerHTML = `
        <h2> Your Cart Is Empty  </h2>
        <a href="products.html">go to shop ?</a>
        `
        cartInfo.style.display = 'none'
    }else{

        let item = ''
    
        for(let i = 0 ; i < cart.length ; i++){
            
            totalPrice += cart[i].ProPrice.new * cart[i].amount
            
            item += `
            <div class="cart-product">
          
                  <div class="id">
                    <b>${i + 1}</b>
                  </div>
          
                  <div class="pro-name">
                    <span>${cart[i].ProName}</span>
                    <b>(${cart[i].ProCategory})</b>
                  </div>
          
                  <div class="pro-image" >
                    <img src=${cart[i].ProImage} alt="">
                  </div>
          
                  <div class="pro-amount">
                    <button onclick ="counter('plus' , ${i})">+</button>
                    <span>${cart[i].amount}</span>
                    <button onclick ="counter('minus' , ${i})">-</button>
                  </div>
          
                  <div class="pro-price">
                    <b>$${cart[i].ProPrice.new * cart[i].amount}</b>
                  </div>
          
                  <div class="cart-actions">
                    <button onclick = 'deleteProduct(${i})'>
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </div>
          
                </div>
            
            `
            cartTotal.innerHTML = `${totalPrice}$`
        }
        cartProducts.innerHTML = item
        cartInfo.style.display = 'flex'
    }
    cartCount.innerHTML = cart.length
    localStorage.setItem('cart' , JSON.stringify(cart))

    
}

displayCart()

function deleteProduct(index){
    
    
    
    alert.classList.add('active')
    alertProName.children[0].innerHTML = `(${cart[index].ProName})`

    deletedIndex = index
        
        // cart.splice(index , 1)
        // alert.classList.remove('active')
        // displayCart()

    

    

}

yesBtn.onclick = function(){
    cart.splice(deletedIndex , 1)
    alert.classList.remove('active')
    displayCart()
}

noBtn.onclick = function(){
    alert.classList.remove('active')
}

//-----------amount-handle---------//





function counter(op , index){
    let amountLength = 0
    if(op == 'plus'){

        ++cart[index].amount
        
    }else{

        if(cart[index].amount == 1){
            cart[index].amount = 1
        }else{
            --cart[index].amount
            

        }

    }
    if(cart[index].amount == 1){
        cartCount.innerHTML = cart.length
    }else{
        
        for(let i = 0 ; i < cart.length ; i++){

            amountLength += cart[i].amount
        }


        cartCount.innerHTML= amountLength
    }
    displayCart()
}




