document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    const prevButton = document.querySelector('.prev');
    const nextButton = document.querySelector('.next');
    const slideButtons = document.querySelectorAll('.slider-button button, .slider-button-toyota button');

    let currentSlide = 0;
   
    function animateSlideContent(slide, isActive) {
        const textElements = slide.querySelectorAll('p, a');
        const carImage = slide.querySelector('img');

        if (isActive) {
            
            textElements.forEach((el, index) => {
                el.style.opacity = '0';
                el.style.transform = 'translateX(-50px)';
                setTimeout(() => {
                    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    el.style.opacity = '1';
                    el.style.transform = 'translateX(0)';
                }, 100 * index);
            });

          
            if (carImage) {
                carImage.style.opacity = '0';
                carImage.style.transform = 'translateX(50px)';
                setTimeout(() => {
                    carImage.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    carImage.style.opacity = '1';
                    carImage.style.transform = 'translateX(0)';
                }, 300);
            }
        } else {
        
            textElements.forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateX(-50px)';
            });
            if (carImage) {
                carImage.style.opacity = '0';
                carImage.style.transform = 'translateX(50px)';
            }
        }
    }

 function showSlide(index) {
    slides.forEach((slide, i) => {
        if (i === index) {
            slide.style.display = 'block';
            animateSlideContent(slide, true);
        } else {
            slide.style.display = 'none';
            animateSlideContent(slide, false);
        }
    });
    }

    prevButton.addEventListener('click', function(e) {
        e.preventDefault();
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    });

    nextButton.addEventListener('click', function(e) {
        e.preventDefault();
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    });

    slideButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });


    showSlide(currentSlide);
});


