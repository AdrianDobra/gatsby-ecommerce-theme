// Smooth scroll for navigation links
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

// Radio play button functionality
const playButton = document.getElementById("playButton")
let isPlaying = false

if (playButton) {
  playButton.addEventListener("click", function () {
    isPlaying = !isPlaying
    const icon = this.querySelector(".button-icon")
    const text = this.querySelector(".button-text")

    if (isPlaying) {
      icon.textContent = "⏸"
      text.textContent = "PAUSE"
      this.style.background = "var(--color-accent)"
    } else {
      icon.textContent = "▶"
      text.textContent = "PLAY LIVE"
      this.style.background = "var(--color-background)"
    }
  })
}

window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset

  // Old hero image parallax (kept for compatibility)
  const heroImage = document.querySelector(".hero-image")
  if (heroImage && scrolled < window.innerHeight) {
    heroImage.style.transform = `translateY(${scrolled * 0.4}px)`
  }

  // New parallax system for elements with data-speed attribute
  const parallaxElements = document.querySelectorAll("[data-speed]")
  parallaxElements.forEach((element) => {
    const speed = Number.parseFloat(element.getAttribute("data-speed"))
    const rect = element.getBoundingClientRect()
    const elementTop = rect.top + scrolled

    // Only apply parallax if element is in viewport or near it
    if (scrolled + window.innerHeight > elementTop && scrolled < elementTop + rect.height) {
      const yPos = (scrolled - elementTop) * speed
      element.style.transform = `translateY(${yPos}px)`
    }
  })
})

const mobileMenuToggle = document.getElementById("mobileMenuToggle")
const mainNav = document.getElementById("mainNav")

if (mobileMenuToggle && mainNav) {
  mobileMenuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("active")
    mobileMenuToggle.classList.toggle("active")

    // Prevent body scroll when menu is open
    if (mainNav.classList.contains("active")) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
  })

  // Close menu when clicking on a navigation link
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("active")
      mobileMenuToggle.classList.remove("active")
      document.body.style.overflow = ""
    })
  })

  // Close menu when clicking outside
  document.addEventListener("click", (event) => {
    const isClickInsideNav = mainNav.contains(event.target)
    const isClickOnToggle = mobileMenuToggle.contains(event.target)

    if (!isClickInsideNav && !isClickOnToggle && mainNav.classList.contains("active")) {
      mainNav.classList.remove("active")
      mobileMenuToggle.classList.remove("active")
      document.body.style.overflow = ""
    }
  })
}

// Add animation on scroll for arts cards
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

document
  .querySelectorAll(
    ".art-card, .art-item, .sports-image-wrapper, .community-image, .magazine-card, [data-scroll-reveal]",
  )
  .forEach((card) => {
    card.style.opacity = "0"
    card.style.transform = "translateY(30px)"
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(card)
  })
