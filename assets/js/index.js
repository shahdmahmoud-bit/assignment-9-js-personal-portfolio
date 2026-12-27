// ^ Write your JavaScript code here
//*Dark / Light Mode
var modeBtn = document.querySelector("#theme-toggle-button")

modeBtn.addEventListener("click", function () {
    document.documentElement.classList.toggle("dark")
})

//*Navbar Active
var navLinks = Array.from(document.querySelectorAll(".nav-links a"))
var sections = Array.from(document.querySelectorAll("section"))

window.addEventListener("scroll", function () {
    for (var i = 0; i < sections.length; i++) {
        var sectionTop = sections[i].offsetTop
        if (window.scrollY >= sectionTop - 100) {
            for (var n = 0; n < navLinks.length; n++) {
                if (navLinks[n].getAttribute("href") === "#" + sections[i].id) {
                    navLinks[n].classList.add("active")
                } else {
                    navLinks[n].classList.remove("active")
                }
            }
        }
    }
})

//*Nav&tabs
var tabBtns = Array.from(document.querySelectorAll(".portfolio-filter"))
var projects = Array.from(document.querySelectorAll(".portfolio-item"))

var activeClass = tabBtns[0].className
var normalClass = tabBtns[1].className

for (var i = 0; i < tabBtns.length; i++) {
    tabBtns[i].addEventListener("click", function () {
        var filter = this.getAttribute("data-filter")

        for (var c = 0; c < tabBtns.length; c++) {
            tabBtns[c].classList = normalClass
        }
        this.classList = activeClass

        for (var n = 0; n < projects.length; n++) {
            var projectCategory = projects[n].getAttribute("data-category")

            if (filter === "all" || filter === projectCategory) {
                projects[n].style.display = ""
            } else {
                projects[n].style.display = "none"
            }
        }
    })

}

//*Carousel
var carousel = document.querySelector("#testimonials-carousel")
var cardsCars = Array.from(document.querySelectorAll(".testimonial-card"))
var indicators = Array.from(document.querySelectorAll(".carousel-indicator"))
var next = document.querySelector("#next-testimonial")
var prev = document.querySelector("#prev-testimonial")
var current = 0

function moveCarousel() {
    var cardWidth = cardsCars[0].offsetWidth
    var visible = Math.round(carousel.offsetWidth / cardWidth)
    var last = cardsCars.length - visible

    if (current > last) {
        current = 0
    }
    if (current < 0) {
        current = last
    }

    carousel.style.transform = "translateX(" + current * cardWidth + "px)"

    for (var i = 0; i < indicators.length; i++) {
        indicators[i].classList.toggle("bg-accent", i === current)
        indicators[i].classList.toggle("bg-slate-400", i !== current)
        indicators[i].classList.toggle("dark:bg-slate-600", i !== current)
    }
}

next.addEventListener("click", function () {
    current++
    moveCarousel()
})

prev.addEventListener("click", function () {
    current--
    moveCarousel()
})

for (var j = 0; j < indicators.length; j++) {
    indicators[j].addEventListener("click", function () {
        current = Number(this.getAttribute("data-index"))
        moveCarousel()
    })
}

moveCarousel()

//*Scroll to top
var topBtn = document.querySelector("#scroll-to-top")

document.addEventListener("scroll", function () {
    topBtn.classList.toggle("opacity-0", window.scrollY < 350)
    topBtn.classList.toggle("invisible", window.scrollY < 350)
})

topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" })
})

//*Settings Sidebar
var settingsBtn = document.querySelector("#settings-toggle")
var sidebar = document.querySelector("#settings-sidebar")
var closeBtn = document.querySelector("#close-settings")
var fontBtns = Array.from(document.querySelectorAll(".font-option"))
var grid = document.querySelector("#theme-colors-grid")
var resetBtn = document.querySelector("#reset-settings")

settingsBtn.addEventListener("click", function () {
    sidebar.classList.toggle("translate-x-full")
})

closeBtn.addEventListener("click", function () {
    sidebar.classList.add("translate-x-full")
})

for (var f = 0; f < fontBtns.length; f++) {
    fontBtns[f].addEventListener("click", function () {
        var font = this.getAttribute("data-font")

        document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo")

        document.body.classList.add("font-" + font)

        for (var x = 0; x < fontBtns.length; x++) {
            var selected = fontBtns[x] === this

            fontBtns[x].classList.toggle("border-primary", selected)
            fontBtns[x].classList.toggle("border-slate-200", !selected)
            fontBtns[x].classList.toggle("dark:border-slate-700", !selected)
        }
    })
}

var colors = [
    ["#6366f1", "#8b5cf6", "#ec4899"],
    ["#10b981", "#14b8a6", "#06b6d4"],
    ["#f97316", "#ef4444", "#eab308"],
    ["#3b82f6", "#0ea5e9", "#22d3ee"]
]

for (var a = 0; a < colors.length; a++) {
    var circle = document.createElement("button")
    circle.type = "button"
    circle.className = "w-12 h-12 rounded-full cursor-pointer"
    circle.style.background = colors[a][0]
    circle.setAttribute("data-index", a)

    circle.addEventListener("click", function () {
        var theme = colors[Number(this.getAttribute("data-index"))]
        document.documentElement.style.setProperty("--color-primary", theme[0])
        document.documentElement.style.setProperty("--color-secondary", theme[1])
        document.documentElement.style.setProperty("--color-accent", theme[2])
    })

    grid.appendChild(circle)
}

resetBtn.addEventListener("click", function () {
    document.documentElement.style.removeProperty("--color-primary")
    document.documentElement.style.removeProperty("--color-secondary")
    document.documentElement.style.removeProperty("--color-accent")
    document.querySelector('[data-font="tajawal"]').click()
})