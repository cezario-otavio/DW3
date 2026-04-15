let text = `#`
const container = window.document.querySelector(`#container`)

//container.innerHTML = `<h1 id="cor"> olá mundo</h1>`
//container.textContent = `olá mundo`

const quadrados = document.createElement(`div`)
quadrados.id = `quadrados`
container.appendChild(quadrados)


for (let i = 0; i < 100; i++) {
     
    const quadrado = document.createElement(`div`)
    quadrados.appendChild(quadrado)
    quadrado.classList.add(`quadrado`)
    quadrado.id = `quadrado${i}`}

    const mudardeCor = () =>{
        const retangulo = document.querySelector(`#retangulo`)
        //retangulo.style.backgroundColor = `blue`
         
        if (retangulo.classList.contains(`retanguloBlack`)) {
        retangulo.classList.remove(`retanguloBlack`)
        retangulo.classList.add(`retanguloRosa`)
        }else{
        retangulo.classList.add(`retanguloBlack`)
        retangulo.classList.remove(`retanguloRosa`)
        }
    }