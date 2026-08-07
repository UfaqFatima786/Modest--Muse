

var swiper = new Swiper(".bestSellerSwiper", {

slidesPerView:4,

spaceBetween:25,

loop:true,

autoplay:{
delay:2500,
disableOnInteraction:false,
},

pagination:{
el:".swiper-pagination",
clickable:true,
},

breakpoints:{

320:{
slidesPerView:1
},

768:{
slidesPerView:2
},

992:{
slidesPerView:3
},

1200:{
slidesPerView:4
}

}

});
