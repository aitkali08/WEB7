$(document).ready(function () {
	console.log('jQuery is ready!')

	// Task 1: Selectors & CSS
	// Change styles dynamically
	$('.logo').css({
		'font-size': '28px',
		'letter-spacing': '1px',
	})

	// Task 2: Visibility Methods
	// Mobile menu toggle
	$('#menuToggle').click(function () {
		$('#navLinks').slideToggle(300)
		$(this).find('i').toggleClass('fa-bars fa-times')
	})

	// Read more toggle
	$('#readMore').click(function () {
		$('#moreText').slideToggle(500)
		$(this).text(function (i, text) {
			return text === 'Read More' ? 'Read Less' : 'Read More'
		})
	})

	// Task 3: Fade Methods
	// Portfolio item hover effects
	$('.portfolio-item').hover(
		function () {
			$(this).find('.portfolio-img img').stop().fadeTo(200, 0.8)
		},
		function () {
			$(this).find('.portfolio-img img').stop().fadeTo(200, 1)
		}
	)

	// Task 4: Slide Methods
	// Skill bars animation on scroll
	function animateSkillBars() {
		$('.skill-level').each(function () {
			var level = $(this).data('level')
			$(this).animate(
				{
					width: level + '%',
				},
				1500
			)
		})
	}

	// Check if skills section is in view
	function checkScroll() {
		var skillsTop = $('.skills').offset().top
		var windowBottom = $(window).scrollTop() + $(window).height()

		if (windowBottom > skillsTop + 100) {
			animateSkillBars()
			$(window).off('scroll', checkScroll)
		}
	}

	$(window).scroll(checkScroll)
	checkScroll() // Check on page load

	// Task 5: Add & Remove Elements
	// Add new portfolio items dynamically
	$('.view-project').click(function () {
		var projectTitle = $(this).closest('.portfolio-info').find('h3').text()
		var newItem = $(
			'<div class="portfolio-item" data-category="web">' +
				'<div class="portfolio-img">' +
				'<img src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="New Project">' +
				'</div>' +
				'<div class="portfolio-info">' +
				'<h3>Detailed View: ' +
				projectTitle +
				'</h3>' +
				'<p>Additional details about this project would appear here.</p>' +
				'<button class="btn close-project">Close</button>' +
				'</div>' +
				'</div>'
		)

		$('.portfolio-grid').prepend(newItem.hide().fadeIn(800))

		// Close button functionality
		$('.close-project').click(function () {
			$(this)
				.closest('.portfolio-item')
				.fadeOut(500, function () {
					$(this).remove()
				})
		})
	})

	// Task 6: Modifying Attributes
	// Change image on download CV button hover
	var originalImage = $('.about-image img').attr('src')
	$('#downloadCV').hover(
		function () {
			$('.about-image img').attr(
				'src',
				'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80'
			)
		},
		function () {
			$('.about-image img').attr('src', originalImage)
		}
	)

	// Task 7: Form Interaction
	// Live form validation and preview
	$('#name, #email, #subject, #message').on('input', function () {
		var field = $(this).attr('id')
		var value = $(this).val()

		if (value.length > 0) {
			$(this).css('border-color', '#28a745')
		} else {
			$(this).css('border-color', '#dc3545')
		}
	})

	// Form submission
	$('#contactForm').submit(function (e) {
		e.preventDefault()

		var name = $('#name').val()
		var email = $('#email').val()
		var subject = $('#subject').val()
		var message = $('#message').val()

		// Simple validation
		if (name && email && subject && message) {
			$('#formMessage')
				.html(
					'Thank you, ' + name + '! Your message has been sent successfully.'
				)
				.fadeIn(500)
			$('#contactForm')[0].reset()

			// Reset border colors
			$('#name, #email, #subject, #message').css('border-color', '#ddd')

			// Hide message after 5 seconds
			setTimeout(function () {
				$('#formMessage').fadeOut(500)
			}, 5000)
		} else {
			$('#formMessage')
				.html('Please fill in all fields.')
				.css({
					background: '#f8d7da',
					color: '#721c24',
				})
				.fadeIn(500)
		}
	})

	// Task 8: Basic Animation
	// Back to top button
	$(window).scroll(function () {
		if ($(this).scrollTop() > 300) {
			$('#backToTop').fadeIn(300).addClass('show')
		} else {
			$('#backToTop').fadeOut(300).removeClass('show')
		}
	})

	$('#backToTop').click(function () {
		$('html, body').animate(
			{
				scrollTop: 0,
			},
			800
		)
		return false
	})

	// Task 9: Sequential Animations
	// Hero text animation on page load
	$('.hero h1').hide().delay(200).fadeIn(1000)
	$('.hero p').hide().delay(500).fadeIn(1000)
	$('.hero-btns').hide().delay(800).fadeIn(1000)

	// Task 10: Combined Animation
	// Portfolio filter animation
	$('.filter-btn').click(function () {
		$('.filter-btn').removeClass('active')
		$(this).addClass('active')

		var filter = $(this).data('filter')

		if (filter === 'all') {
			$('.portfolio-item').fadeOut(300).delay(300).fadeIn(500)
		} else {
			$('.portfolio-item').each(function () {
				if ($(this).data('category') === filter) {
					$(this).fadeOut(300).delay(300).fadeIn(500)
				} else {
					$(this).fadeOut(300)
				}
			})
		}
	})

	// Testimonial slider
	var currentTestimonial = 0
	var testimonials = $('.testimonial')

	function showTestimonial(index) {
		testimonials.removeClass('active')
		$(testimonials[index]).addClass('active')
	}

	$('.next-testimonial').click(function () {
		currentTestimonial = (currentTestimonial + 1) % testimonials.length
		showTestimonial(currentTestimonial)
	})

	$('.prev-testimonial').click(function () {
		currentTestimonial =
			(currentTestimonial - 1 + testimonials.length) % testimonials.length
		showTestimonial(currentTestimonial)
	})

	// Auto-advance testimonials
	setInterval(function () {
		currentTestimonial = (currentTestimonial + 1) % testimonials.length
		showTestimonial(currentTestimonial)
	}, 5000)

	// Smooth scrolling for navigation links
	$('a[href^="#"]').click(function (e) {
		e.preventDefault()
		var target = $(this.getAttribute('href'))
		if (target.length) {
			$('html, body').animate(
				{
					scrollTop: target.offset().top - 70,
				},
				800
			)
		}
	})

	// Fade in elements on scroll
	function fadeInOnScroll() {
		$('.fade-in').each(function () {
			var elementTop = $(this).offset().top
			var elementBottom = elementTop + $(this).outerHeight()
			var viewportTop = $(window).scrollTop()
			var viewportBottom = viewportTop + $(window).height()

			if (elementBottom > viewportTop && elementTop < viewportBottom) {
				$(this).addClass('visible')
			}
		})
	}

	$(window).scroll(fadeInOnScroll)
	fadeInOnScroll()
})
