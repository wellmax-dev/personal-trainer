// Navbar scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar")
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
})

// Mobile menu toggle
const hamburger = document.getElementById("hamburger")
const navMenu = document.getElementById("navMenu")

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active")
  hamburger.classList.toggle("active")
})

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active")
    hamburger.classList.remove("active")
  })
})

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Counter animation
const counters = document.querySelectorAll(".counter")
const speed = 200

const animateCounter = (counter) => {
  const target = +counter.getAttribute("data-target")
  const count = +counter.innerText
  const increment = target / speed

  if (count < target) {
    counter.innerText = Math.ceil(count + increment)
    setTimeout(() => animateCounter(counter), 1)
  } else {
    counter.innerText = target
  }
}

// Intersection Observer for counter animation
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counter = entry.target
        animateCounter(counter)
        counterObserver.unobserve(counter)
      }
    })
  },
  { threshold: 0.5 },
)

counters.forEach((counter) => {
  counterObserver.observe(counter)
})

// Slider functionality
const slider = document.getElementById("slider")
const prevBtn = document.getElementById("prevBtn")
const nextBtn = document.getElementById("nextBtn")
let currentSlide = 0
const slides = document.querySelectorAll(".slide")
const totalSlides = slides.length

function showSlide(index) {
  if (index >= totalSlides) {
    currentSlide = 0
  } else if (index < 0) {
    currentSlide = totalSlides - 1
  } else {
    currentSlide = index
  }
  slider.style.transform = `translateX(-${currentSlide * 100}%)`
}

nextBtn.addEventListener("click", () => {
  showSlide(currentSlide + 1)
})

prevBtn.addEventListener("click", () => {
  showSlide(currentSlide - 1)
})

// Auto slide
setInterval(() => {
  showSlide(currentSlide + 1)
}, 5000)

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe all sections
document.querySelectorAll("section").forEach((section) => {
  section.style.opacity = "0"
  section.style.transform = "translateY(30px)"
  section.style.transition = "all 0.6s ease"
  observer.observe(section)
})

// Contact form submission
const contactForm = document.getElementById("contactForm")
contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Get form data
  const formData = new FormData(contactForm)
  const name = formData.get("name") || contactForm.querySelector('input[type="text"]').value
  const phone = formData.get("phone") || contactForm.querySelector('input[type="tel"]').value
  const message = formData.get("message") || contactForm.querySelector("textarea").value

  // WhatsApp message
  const whatsappMessage = `Olá Douglas! Meu nome é ${name}. ${message}`
  const whatsappNumber = "5511999999999" // Substitua pelo número real do WhatsApp
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  // Open WhatsApp
  window.open(whatsappURL, "_blank")

  // Reset form
  contactForm.reset()
  alert("Redirecionando para o WhatsApp...")
})

// Parallax effect on hero
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const hero = document.querySelector(".hero")
  if (hero) {
    hero.style.transform = `translateY(${scrolled * 0.5}px)`
  }
})
