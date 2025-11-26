// slider-sittings
$(document).ready(function(){
  $('.new-products .slider-container .cards-slider').slick({
      autoplay: true,
      autoplaySpeed: 2000,
      dots: false,
      arrows: true,
      slidesToShow: 4,
      prevArrow: $('.new-products .slider-container .arrows-container button.prev-btn'),
      nextArrow: $('.new-products .slider-container .arrows-container button.next-btn '),
      responsive: [
        {
            breakpoint: 1200, // لابتوب صغير
            settings: {
                slidesToShow: 3
            }
        },
        {
            breakpoint: 992, // تابلت كبير
            settings: {
                slidesToShow: 2
            }
        },
        {
            breakpoint: 576, // موبايل
            settings: {
                slidesToShow: 1, 
            }
        }
    ]
  });
});

$(document).ready(function(){
    $('.top-selling .slider-container .cards-slider').slick({
        autoplay: true,
        autoplaySpeed: 2000,
        dots: false,
        arrows: true,
        slidesToShow: 4,
        prevArrow: $('.top-selling .slider-container .arrows-container button.prev-btn'),
        nextArrow: $('.top-selling .slider-container .arrows-container button.next-btn '),
        responsive: [
          {
              breakpoint: 1200, // لابتوب صغير
              settings: {
                  slidesToShow: 3
              }
          },
          {
              breakpoint: 992, // تابلت كبير
              settings: {
                  slidesToShow: 2
              }
          },
          {
              breakpoint: 576, // موبايل
              settings: {
                  slidesToShow: 1, 
              }
          }
      ]
    });
  });

const mobileMenuIcon = document.querySelector('.mobile-menu-icon')
const mobileMenu = document.querySelector('.mobile-menu')
const cartCount = document.getElementById('cartCount')
let cart = JSON.parse(localStorage.getItem('cart')) || []



mobileMenuIcon.addEventListener('click' , function(e){
    
    
    mobileMenu.classList.toggle('active')
    
    mobileMenu.onclick = function(e){
        e.target.classList.toggle('active')
        
    }
})

//----amount-handler-----//
function amountHandler(){
    cartCount.innerHTML = cart.length
}

amountHandler()










