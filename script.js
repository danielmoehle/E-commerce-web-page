let pic1 = document.getElementById('pic1')
let pic2 = document.getElementById('pic2')
let pic3 = document.getElementById('pic3')
let pic4 = document.getElementById('pic4')
let minusBtn = document.getElementById('minusBtn')
let plusBtn = document.getElementById('plusBtn')
let addToCartBtn = document.getElementById('addToCartBtn')
let totalCartQty = document.getElementById('totalCartQty')
let cartBtn = document.getElementById('cartBtn')
let infoQty = document.getElementById('infoQty')
let cartItemContainer = document.createElement ('div')
let cartItemQty = document.createElement('div')
let itemTotal = document.createElement('p')




pic1.addEventListener('click', lightBox)
pic2.addEventListener('click', lightBox)
pic3.addEventListener('click', lightBox)
pic4.addEventListener('click', lightBox)
plusBtn.addEventListener('click', addCartQty)
minusBtn.addEventListener('click', minusCartQty)
addToCartBtn.addEventListener('click', addToCart)
cartBtn.addEventListener('click', openCart)


function lightBox() {
let lightBoxBackground = document.createElement('div')
lightBoxBackground.id = 'lightBoxBackground'
lightBoxBackground.className = 'lightBoxBackground' 
lightBoxBackground.style.display = "block"

let lightBoxImgContainer = document.createElement('img')
lightBoxImgContainer.className = "lightBoxImgContainer"
lightBoxImgContainer.id = 'lightBoxImgContainer'
let nextBtn = document.createElement('button')
let nextImg = document.createElement('img')
nextImg.src = 'icon-next.svg'
nextBtn.appendChild(nextImg)
nextBtn.className = "nextBtn"
let previousBtn = document.createElement('button')
let previousImg = document.createElement('img')
previousImg.src = 'icon-previous.svg'
previousBtn.appendChild(previousImg)
previousBtn.className = "previousBtn"
let closewindow = document.createElement('button')
let closeWindowImg = document.createElement('img')
closeWindowImg.src = 'icon-close.svg'
closewindow.appendChild(closeWindowImg)
closewindow.className = "closeWindow"
let lightBoxThumbNailsContainer = document.createElement('div')
lightBoxThumbNailsContainer.className = "lightBoxThumbNailContainer"
let lightBoxThumbnail1 = document.createElement('img')
let lightBoxThumbnail2 = document.createElement('img')
let lightBoxThumbnail3 = document.createElement('img')
let lightBoxThumbnail4 = document.createElement('img')

lightBoxThumbnail1.src = "image-product-1.jpg"
lightBoxThumbnail2.src = "image-product-2.jpg"
lightBoxThumbnail3.src = "image-product-3.jpg"
lightBoxThumbnail4.src = "image-product-4.jpg"

lightBoxThumbnail1.className = "lightBoxThumbNails"
lightBoxThumbnail2.className = "lightBoxThumbNails"
lightBoxThumbnail3.className = "lightBoxThumbNails"
lightBoxThumbnail4.className = "lightBoxThumbNails"


lightBoxImgContainer.src = this.src
let ThumbNails = ["image-product-1.jpg","image-product-2.jpg","image-product-3.jpg","image-product-4.jpg"];

nextBtn.addEventListener('click',scrollImgRight)
previousBtn.addEventListener('click', scrollImgLeft)
lightBoxImgContainer.addEventListener('click', stopPropagation)
lightBoxThumbNailsContainer.addEventListener('click', stopPropagation)
lightBoxThumbnail1.addEventListener('click', lightBoxSelection)
lightBoxThumbnail2.addEventListener('click', lightBoxSelection)
lightBoxThumbnail3.addEventListener('click', lightBoxSelection)
lightBoxThumbnail4.addEventListener('click', lightBoxSelection)

let newIndex = parseInt(this.getAttribute("data-index"))
console.log(newIndex)
let currentIndex = newIndex

function scrollImgRight(event) {
    event.stopPropagation();
    currentIndex++
    if(currentIndex >= ThumbNails.length) {
        currentIndex = 0
    }

    lightBoxImgContainer.src = ThumbNails[currentIndex]

}

function scrollImgLeft(event) {
    event.stopPropagation();
    currentIndex--
    if(currentIndex < 0) {
        currentIndex = ThumbNails.length - 1
    }

    lightBoxImgContainer.src = ThumbNails[currentIndex]
}

function stopPropagation(event) {
    event.stopPropagation();
}

function lightBoxSelection() {
    if(this.clicked === true) {
        lightBoxImgContainer.src = this.src
    }
}




lightBoxBackground.addEventListener('click', closeLightBox)

function closeLightBox() {
    lightBoxBackground.style.display = "none"
}







document.body.appendChild(lightBoxBackground)
lightBoxBackground.appendChild(lightBoxImgContainer)
lightBoxBackground.appendChild(nextBtn)
lightBoxBackground.appendChild(previousBtn)
lightBoxBackground.appendChild(closewindow)
lightBoxBackground.appendChild(lightBoxThumbNailsContainer)
lightBoxThumbNailsContainer.appendChild(lightBoxThumbnail1)
lightBoxThumbNailsContainer.appendChild(lightBoxThumbnail2)
lightBoxThumbNailsContainer.appendChild(lightBoxThumbnail3)
lightBoxThumbNailsContainer.appendChild(lightBoxThumbnail4)
}

let qtyElement = document.getElementById('infoQty')
let cartQty = parseInt(qtyElement.innerHTML)


function addCartQty() {
    cartQty += 1
    qtyElement.innerHTML = cartQty
}

function minusCartQty() {
    if (cartQty <= 0) {
        return
    }
    cartQty -= 1
    qtyElement.innerHTML = cartQty

}
let totalCartQtyElement = parseInt(totalCartQty.innerHTML)
let addToCartText = document.getElementById('addToCartText')


let cartLightBox = document.createElement('div')
cartLightBox.className = 'cartLightBox'
cartLightBox.id = 'cartLightBox'
let cartContainer = document.createElement('div')
cartContainer.className = 'cartContainer'
cartContainer.id = 'cartContainer'


function openCart() {
    if (document.getElementById('cartItemContainer')) {
        cartLightBox.style.display = "block"
    } else {
    if(totalCartQty.innerHTML <= 0){
        return
    }
    cartLightBox.addEventListener('click', closeCart)

    let cartHeader = document.createElement('div')
    cartHeader.className = 'cartHeader'
    cartHeader.innerHTML = "Cart"

    function closeCart() {
        cartLightBox.style.display = "none"
    }

    function stopPropagation(event) {
        event.stopPropagation();
    }

    cartContainer.addEventListener('click', stopPropagation)

    document.body.append(cartLightBox)
    cartLightBox.appendChild(cartContainer)
    cartContainer.appendChild(cartHeader)
}}

function addToCart() {
    if (cartQty >= 1) {
         totalCartQty.style.display = "block"
         addToCartText.innerHTML = "Update Cart"
         totalCartQty.innerHTML = cartQty
        } else {
            addToCartText.innerHTML = 'Add To Cart'
            totalCartQty.style.display = "none"
        }


  
    if (cartItemContainer.innerHTML) {
        // document.getElementById("cartItemContainer").style.display = "block"
        totalCartQty.innerHTML = infoQty.innerHTML
        // cartItemQty = infoQty
        cartItemQty.innerHTML = infoQty.innerHTML + 'X'
        itemTotal.innerHTML = `Total $${125 * parseInt(cartItemQty.innerHTML)}`

        if(parseInt(infoQty.innerHTML) === 0) {
            document.getElementById("cartItemContainer").remove()
    } 
        

    } else {
    cartItemContainer.style.display = "flex"
    cartItemContainer.className = 'cartItemContainer'
    cartItemContainer.id = 'cartItemContainer'

    cartItemQty.style.display = "block"
    cartItemQty.className = "cartItemQty"
    cartItemQty.id = "cartItemQty"
    cartItemQty.innerHTML = totalCartQty.innerHTML + 'X'

    let cartItemDescription = document.createElement('p')
    cartItemDescription.className = "cartItemType"
    cartItemDescription.innerText = "Fall Limited Addition Sneakers"

    let cartTotal = 125 * parseInt(cartItemQty.innerHTML)


    
    itemTotal.style.display = "block"
    itemTotal.id = "cartItemTotal"
    itemTotal.className = "cartItemTotal"
    itemTotal.innerText = `Total $${cartTotal}`

    // `<p class="cartItemType">Fall Limited Addition Sneakers</p><p class="cartItemTotal">Total $${cartTotal}</p>`
    // cartItemContainer.innerHTML = cartItemDescription
    cartItemContainer.appendChild(cartItemQty);
    cartItemContainer.appendChild(cartItemDescription)
    // cartItemContainer.appendChild(itemTotal);
    cartItemContainer.appendChild(itemTotal);

    cartContainer.appendChild(cartItemContainer);

    // cartContainer.appendChild(cartItemContainer)
    // cartItemContainer.prepend(cartItemQty)
    // cartItemContainer.appendChild(cartItemDescription)
}
}





