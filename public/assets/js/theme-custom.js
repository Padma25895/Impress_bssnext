; (function ($) {

	$(document).on('click', '.header-area .navbar-wrapper ul li', function () {
		$('.header-area .navbar-wrapper ul li').removeClass('active');
		$(this).toggleClass('active');
	})
	$(document).on('click', '.header-area .navbar-wrapper ul > li.active', function () {
		$(this).removeClass('active');
	})

	$(document).on('click', '.header-area .menu-bar', function () {
		$('.header-area .navbar-wrapper').addClass('active');
	})
	$(document).on('click', '.header-area .navbar-wrapper .close-menu-bar', function () {
		$('.header-area .navbar-wrapper').removeClass('active');
	})

	$(document).on("mouseenter", ".mega-menu-item", function(e) {
		const menu = e.target.getElementsByClassName('mega-menu')[0];
		if (menu) {
			menu.style.display = "block"
		}
	})
	$(document).on("mouseleave", ".mega-menu-inner", function(e) {
		const menu = e.target.offsetParent;
		if (menu) {
			menu.style.display = "none"
		}
	})


	// Testimonial Slider
	if ($('.testimonial-slider').length) {
		const swiper = new Swiper('.testimonial-slider', {
			// Optional parameters
			loop: true,
			spaceBetween: 30,

			// Navigation arrows
			navigation: {
				nextEl: '.swiper-button-next',
				prevEl: '.swiper-button-prev',
			},
			speed: 800, 
			easing: 'easeOutQuad',
		});
	}

	

	// Project Slider
	if ($('.project-slider').length) {
		const swiper2 = new Swiper(".project-slider", {
			spaceBetween: 24,
			centeredSlides: false,
			loop:false,
			items: 3,
			autoHeight: true,
			pagination: {
				el: ".swiper-pagination",
				clickable: true,
			},
			breakpoints: {
				485: {
					// slidesPerView: 1,
				},
				768: {
					slidesPerView: 2,
				},
				1024: {
					slidesPerView: 3,
				}
			}
		});
	}

	// Contact Form Budget Slider

	if ($('#budget-value').length) {
		const value = document.querySelector("#budget-value");
		const input = document.querySelector("#pi_input");
		const budgetInput = document.querySelector('input[name="budget"]'); // Added this line
	
		value.textContent = input.value;
		budgetInput.value = input.value; // Store the budget value in the hidden input field
	
		input.addEventListener("input", (event) => {
			value.textContent = event.target.value;
			budgetInput.value = event.target.value; // Update the hidden input field when the user changes the budget
		});
	}
	

	//Menu bar 
	
	if ($('.header-2').length) {
		$(window).scroll(function () {
			if ($(window).scrollTop() > 50) {
				$('.header-2').addClass('is-fixed');
			} else {
				$('.header-2').removeClass('is-fixed');
			}
		});
	}

})(jQuery)

// Service Cards PopIn Animation //
const observer = new IntersectionObserver(entries => {
	// Loop over the entries
	entries.forEach(entry => {
		// If the element is visible
		if (entry.isIntersecting) {
			// Add the animation class
			entry.target.classList.add('pop-in');
		}
	});
});

const cards = document.getElementsByClassName('service-card');

for (let i = 0; i < cards.length; i++) {
	observer.observe(cards.item(i));
}

// Slide-left Animation //

$(document).ready(function() {
    const animationElements = $('.animation-slide-left');
  
    function checkInView() {
      const windowHeight = $(window).height();
      const windowTop = $(window).scrollTop();
      const windowBottom = windowTop + windowHeight;
  
      animationElements.each(function() {
        const element = $(this);
        const elementTop = element.offset().top;
        const elementBottom = elementTop + element.outerHeight();
  
        if (elementBottom >= windowTop && elementTop <= windowBottom) {
          element.addClass('slide-left');
        }
      });
    }
    
    $(window).on('scroll resize', checkInView).trigger('scroll');
  });

// Slide-Right Animation //

$(document).ready(function() {
    const animationElements = $('.animation-slide-right');
  
    function checkInView() {
      const windowHeight = $(window).height();
      const windowTop = $(window).scrollTop();
      const windowBottom = windowTop + windowHeight;
  
      animationElements.each(function() {
        const element = $(this);
        const elementTop = element.offset().top;
        const elementBottom = elementTop + element.outerHeight();
  
        if (elementBottom >= windowTop && elementTop <= windowBottom) {
          element.addClass('slide-right');
        }
      });
    }
    
    $(window).on('scroll resize', checkInView).trigger('scroll');
  });





  let slideIndex = 1;
  showSlides(slideIndex);

  function plusSlides(n) {
	showSlides(slideIndex += n);
  }

  function showSlides(n) {
	let slides = document.getElementsByClassName("mySlides");
	if (slides.length === 0) return; // Ensure slides exist
	if (n > slides.length) slideIndex = 1;
	if (n < 1) slideIndex = slides.length;
	for (let i = 0; i < slides.length; i++) {
	  slides[i].style.display = "none";  
	}
	slides[slideIndex-1].style.display = "block";  
  }




  // HERO SLIDER
  var menu = [];
  jQuery('.swiper-slide').each( function(index){
	  menu.push( jQuery(this).find('.slide-inner').attr("data-text") );
  });
  var interleaveOffset = 0.5;
  var swiperOptions = {
	  loop: true,
	  speed: 1000,
	  parallax: true,
	  autoplay: {
		  delay: 6500,
		  disableOnInteraction: false,
	  },
	  watchSlidesProgress: true,
	  pagination: {
		  el: '.swiper-pagination',
		  clickable: true,
	  },

	  navigation: {
		  nextEl: '.swiper-button-next',
		  prevEl: '.swiper-button-prev',
	  },

	  on: {
		  progress: function() {
			  var swiper = this;
			  for (var i = 0; i < swiper.slides.length; i++) {
				  var slideProgress = swiper.slides[i].progress;
				  var innerOffset = swiper.width * interleaveOffset;
				  var innerTranslate = slideProgress * innerOffset;
				  swiper.slides[i].querySelector(".slide-inner").style.transform =
				  "translate3d(" + innerTranslate + "px, 0, 0)";
			  }      
		  },

		  touchStart: function() {
			var swiper = this;
			for (var i = 0; i < swiper.slides.length; i++) {
			  swiper.slides[i].style.transition = "";
			}
		  },

		  setTransition: function(speed) {
			  var swiper = this;
			  for (var i = 0; i < swiper.slides.length; i++) {
				  swiper.slides[i].style.transition = speed + "ms";
				  swiper.slides[i].querySelector(".slide-inner").style.transition =
				  speed + "ms";
			  }
		  }
	  }
  };

  var swiper = new Swiper(".swiper-container", swiperOptions);

  // DATA BACKGROUND IMAGE
  var sliderBgSetting = $(".slide-bg-image");
  sliderBgSetting.each(function(indx){
	  if ($(this).attr("data-background")){
		  $(this).css("background-image", "url(" + $(this).data("background") + ")");
	  }
  });