// Fare una funzione con la fetch per ottenere i risultati
// Fare una funzione che riceve i risultati e fa un ciclo
// fare una funzione che crea la card del nostro elemento img

const imgDiv = document.getElementById('imgResult')
const input = document.getElementById('searchInput')
const button = document.getElementById('searchButton')
const modalEl = document.getElementById('imgModal')
const modalImg = document.getElementById('imgModalImg')
const imgModal = modalEl ? new bootstrap.Modal(modalEl) : null
if (modalEl) {
    modalEl.addEventListener('shown.bs.modal', () => {
        const backdrop = document.querySelector('.modal-backdrop')
        if (backdrop) {
            backdrop.style.opacity = '0.80'
        }
    })
}

button.addEventListener('click', (event) => {
    event.preventDefault()
    const inputResult = input.value
    getImgs(inputResult)
})

function getImgs(search) {
    fetch('https://api.pexels.com/v1/search?query=' + search, {
        headers: {
            Authorization: '0GY19AbKrx9n14YS6CpAZNvix12EcGnn3bt6ShhcT16hNAKUFUR401ZU'
        }
    })
        .then((result) => result.json())
        .then((data) => {
            console.log(data)
            resultImg(data.photos)
        })
        .catch((err) => console.log(err))
}

getImgs('cat')

function resultImg(imgs) {
    imgDiv.innerHTML = ''
    imgs.forEach((img) => {
        const imgCard = cardImg(img)
        imgDiv.appendChild(imgCard)
    })
}

function cardImg(img) {
    /*<div class="card" style="width: 18rem;">
  <img src="..." class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">Card title</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
  </div>*/

    const colImg = document.createElement('div')
    colImg.classList.add('col')
    const cardCol = document.createElement('div')
    cardCol.classList.add('card', 'w-100')
    colImg.appendChild(cardCol)
    const imgTag = document.createElement('img')
    imgTag.classList.add('card-img-top', 'img-fluid', 'img-card')
    imgTag.alt = img.alt
    imgTag.src = img.src.large2x
    imgTag.dataset.full = img.src.original
    imgTag.style.cursor = 'pointer'
    imgTag.addEventListener('click', () => {
        if (!imgModal) return
        modalImg.src = imgTag.dataset.full || imgTag.src
        modalImg.alt = imgTag.alt || 'pexels image'
        modalImg.style.maxHeight = '80vh'
        modalImg.style.maxWidth = '90vw'
        modalImg.style.objectFit = 'contain'
        imgModal.show()
    })
    cardCol.appendChild(imgTag)
    return colImg
}
