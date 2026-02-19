import './style.css'
const text = "Hi, I'm Pranay 🚀"
let index = 0
const speed = 100
const typingElement = document.getElementById("typing")

function typeEffect() {
  if (index < text.length) {
    typingElement.textContent += text.charAt(index)
    index++
    setTimeout(typeEffect, speed)
  }
}

typeEffect()