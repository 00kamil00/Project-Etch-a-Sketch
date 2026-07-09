const container = document.querySelector("#container")

createGrid(16)

function createGrid (size) {
for (let i = 0; i < size * size; i++) {
    const div = document.createElement("div")
    div.classList.add("grid-square")
    container.appendChild(div)

    div.addEventListener("mouseenter", () => {
        div.style.backgroundColor = "red"
    })

    div.style.width = `calc(100% / ${size})`
    div.style.height = `calc(100% / ${size})`
}}

const button = document.querySelector("#btn")
button.addEventListener("click", () => {
    let userInput = prompt("set a grid:")

    if (userInput <= 100) {
        container.innerHTML = ""
        createGrid(userInput)
    } else {
        alert("the maximum size is 100")
    }
})