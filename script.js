const leftCarousel = document.querySelector('#buttonLeft')
const rightCarousel = document.querySelector('#buttonRight')
const carousel = document.querySelector('.carouselWrapper')

leftCarousel.addEventListener('click',() =>{
    carousel.scrollLeft -= 300
})

rightCarousel.addEventListener('click', ()=>{
    carousel.scrollLeft += 300
})