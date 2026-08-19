
const NameInputElmt = document.querySelector("#NameInput")
const describtionInputElmt = document.querySelector("#describtionInput")
const priceInputElmt = document.querySelector("#priceInput")
const imagePathInputElmt = document.querySelector("#imagePathInput")
const addNewBtnElmt = document.querySelector("#addNewBtn")
const renderProductsElmt = document.querySelector("#renderProducts")
const renderCartElmt = document.querySelector("#renderCart")
const amtDetailsElmt = document.querySelector("#amtDetails")
const priceDisInputElmt = document.querySelector("#priceDisInput")
const renderWishlistElmt = document.querySelector("#renderWishlist")

const product = []
const cart = []
const wishlist = [] 


function getProductFromLocal(){
    return JSON.parse(localStorage.getItem("b87Product"))
}


function getcartFromLocal(){
    return JSON.parse(localStorage.getItem("b87Cart"))
}

function getwishlistFromLocal(){
    return JSON.parse(localStorage.getItem("b87Wish"))
}

function saveToLocalProduct(p){
    localStorage.setItem("b87Product", JSON.stringify(p))
}


function saveToLocalCart(c){
    localStorage.setItem("b87Cart", JSON.stringify(c))
}
function saveToLocalWishlist(w){
    localStorage.setItem("b87Wish",JSON.stringify(w))
}

function addNewProduct(){

    const newProduct = {
        id: Date.now(),
        name: NameInputElmt.value,
        describtion: describtionInputElmt.value,
        price: Number(priceInputElmt.value),
        discount:Number(priceDisInputElmt.value),
        imgPath: imagePathInputElmt.value
    }

    const productFromLocal = getProductFromLocal()

    productFromLocal.push(newProduct)

    saveToLocalProduct(productFromLocal)

    NameInputElmt.value = ''
    describtionInputElmt.value = ''
    priceInputElmt.value = ''
    priceDisInputElmt.value=''
    imagePathInputElmt.value = ''
}


if(addNewBtnElmt){
    addNewBtnElmt.addEventListener("click", addNewProduct)
}


function renderProducts(){

    if(!renderProductsElmt){
        return
    }

    const productFromLocal = getProductFromLocal()

    renderProductsElmt.innerHTML = productFromLocal.map((prod,i)=>`

       <div class="col-12 col-md-6 col-lg-3 mb-4 mt-3">

    <div class="card border-0 shadow-sm rounded-4 overflow-hidden h-100 product-card">

        <!-- Product Image -->

        <div class="position-relative bg-light p-3">

            <!-- Discount Badge -->

            <button
    class="btn btn-light rounded-circle shadow-sm
           position-absolute top-0 start-0 m-3"
    onclick="addToWishlist(${prod.id})">

    <i class="fa-regular fa-heart text-danger"></i>

</button>


            <img src="${prod.imgPath}"
                 class="card-img-top"
                 style="height: 210px; object-fit: contain;"
                 alt="${prod.name}">

        </div>



        <!-- Product Details -->

        <div class="card-body d-flex flex-column p-4">


            <!-- Product Name -->

            <h5 class="card-title fw-bold mb-2">

                ${prod.name}

            </h5>


            <!-- Description -->

            <p class="card-text text-muted small mb-3">

                ${prod.describtion}

            </p>


            <!-- Price -->

            <div class="mb-3">

                <span class="fs-5 fw-bold text-primary">

                    ₹${prod.price}

                </span>

                <span class="text-muted small ms-2">

                    <i class="fa-solid fa-tag"></i>

                    ${prod.discount}% discount

                </span>

            </div>


            <!-- Divider -->

            <hr class="text-muted opacity-25 mt-auto">


            <!-- Add To Cart -->

            <button
                class="btn btn-primary w-100 rounded-pill py-2 fw-semibold"
                onclick="addToCart(${prod.id})">

                <i class="fa-solid fa-cart-plus me-2"></i>

                Add To Cart

            </button>


        </div>

    </div>

</div>

    `).join("")
}


function addToCart(ID){

    const productFromLocal = getProductFromLocal()
    const cartFromLocal = getcartFromLocal()


    index = productFromLocal.findIndex((p)=>p.id == ID)

    if(index == -1){
        alert("Product not available")
        return
    }


    existingProdInCartIndex = cartFromLocal.findIndex(
        p=>p.prodID == ID
    )


    if(existingProdInCartIndex != -1){

        cartFromLocal[existingProdInCartIndex].quantity += 1

        saveToLocalCart(cartFromLocal)

    }else{

        const prodForCart = productFromLocal.find(
            p=>p.id == ID
        )

        prod = {
            id: Date.now(),
            prodID: prodForCart.id,
            name: prodForCart.name,
            price: prodForCart.price,
            discount:prodForCart.discount,
            quantity: 1
        }

        cartFromLocal.push(prod)

        saveToLocalCart(cartFromLocal)
        document.querySelector("#cartLength").textContent = cartFromLocal.length
    }

}
function addToWishlist(ID){

    const productFromLocal = getProductFromLocal()
    const wishlistFromLocal = getwishlistFromLocal()

    const product = productFromLocal.find(
        p => p.id == ID
    )

    if(!product){

        alert("Product not available")
        return

    }


    const existingProductIndex = wishlistFromLocal.findIndex(
        p => p.id == ID
    )


    if(existingProductIndex != -1){

        // Already in wishlist → Remove

        wishlistFromLocal.splice(existingProductIndex, 1)

        saveToLocalWishlist(wishlistFromLocal)

        alert("Removed from Wishlist")

    }else{

        // Add to wishlist

        wishlistFromLocal.push(product)

        saveToLocalWishlist(wishlistFromLocal)

        alert("Added to Wishlist ❤️")

    }

}

function renderCart(){

    if(!renderCartElmt){
        return
    }

    const cartFromLocal = getcartFromLocal()

    renderCartElmt.innerHTML = cartFromLocal.map((p,i)=>`

        <tr>

            <th scope="row">${i+1}</th>

            <td>${p.name}</td>

            <td>
            Original Price<del>${p.price}</del>
        <span>${p.price - (p.price*p.discount/100).toFixed(2)}</span>
            </td>

            <td>

                <button
                    class="btn btn-secondary"
                    onclick="decreamentProdQuantity(${p.id})">
                    -
                </button>

                <span class="mx-2">
                    ${p.quantity}
                </span>

                <button
                    class="btn btn-secondary"
                    onclick="increamentProdQuantity(${p.id})">
                    +
                </button>

            </td>

        </tr>

    `).join("")


    TotalAmount = cartFromLocal.reduce((tAmt,p,i)=>{
        return tAmt += ((p.price-(p.price *p.discount /100))*p.quantity)
    },0)


    let deliveryCharges = 30

    let handlingCharges = 50
    cartAmt=0
    if(cartFromLocal.length>0){
        if(TotalAmount<1000){
        cartAmt = TotalAmount + deliveryCharges + handlingCharges
    }else{
        deliveryCharges=0; handlingCharges=0
         cartAmt = TotalAmount + deliveryCharges + handlingCharges
    }

        amtDetailsElmt.innerHTML = `

            <p>
                Total Amount ₹
                <i>${TotalAmount.toFixed(2)}</i>
            </p>

            <p>
                Delivery Charges ₹
                <i>${deliveryCharges}</i>
            </p>

            <p>
                Handling Charges ₹
                <i>${handlingCharges}</i>
            </p>

            <p>
                Cart Amount ₹
                <i>${cartAmt.toFixed(2)}</i>
            </p>

        `
    }else{
        amtDetailsElmt.innerHTML=`
        <h1>Your Cart is EMPTY</h1>
        `
    }
}


function renderWishlist(){

    if(!renderWishlistElmt){
        return
    }

    const wishlistFromLocal = getwishlistFromLocal()

    if(wishlistFromLocal.length == 0){

        renderWishlistElmt.innerHTML = `
        
            <div class="col-12 text-center py-5">

                <i class="fa-regular fa-heart fs-1 text-muted"></i>

                <h3 class="mt-3">
                    Your Wishlist is Empty
                </h3>

                <p class="text-muted">
                    Add your favorite products here ❤️
                </p>

            </div>

        `

        return

    }


    renderWishlistElmt.innerHTML = wishlistFromLocal.map(prod => `

        <div class="col-12 col-md-6 col-lg-3 mb-4">

            <div class="card border-0 shadow-sm rounded-4
                        overflow-hidden h-100">

                <div class="bg-light p-3">

                    <img src="${prod.imgPath}"
                         class="card-img-top"
                         style="height:210px; object-fit:contain;"
                         alt="${prod.name}">

                </div>


                <div class="card-body d-flex flex-column">

                    <h5 class="fw-bold">
                        ${prod.name}
                    </h5>

                    <p class="text-muted small">
                        ${prod.describtion}
                    </p>

                    <h5 class="text-primary fw-bold">
                        ₹${prod.price}
                    </h5>


                    <button
                        class="btn btn-primary rounded-pill mt-auto"
                        onclick="addToCart(${prod.id})">

                        <i class="fa-solid fa-cart-plus me-2"></i>

                        Add To Cart

                    </button>

                </div>

            </div>

        </div>

    `).join("")

}
function decreamentProdQuantity(ID){

    const cartFromLocal = getcartFromLocal()

    const index = cartFromLocal.findIndex(
        p => p.id == ID
    )

    if(cartFromLocal[index].quantity > 1){

        cartFromLocal[index].quantity--

        saveToLocalCart(cartFromLocal)

    }else{

        cartFromLocal.splice(index, 1)

        saveToLocalCart(cartFromLocal)

    }

    renderCart()
}


function increamentProdQuantity(ID){

    const cartFromLocal = getcartFromLocal()

    const index = cartFromLocal.findIndex(
        p => p.id == ID
    )

    cartFromLocal[index].quantity++

    saveToLocalCart(cartFromLocal)

    renderCart()
}

window.addEventListener("load",()=>{

    productFromLocal = getProductFromLocal()
    cartFromLocal = getcartFromLocal()
    wishlistFromLocal = getwishlistFromLocal()


    if(!productFromLocal){

        saveToLocalProduct(product)

        productFromLocal = product

    }


    if(!cartFromLocal){

        saveToLocalCart(cart)

        cartFromLocal = cart

    }
if(!wishlistFromLocal){

    saveToLocalWishlist(wishlist)

    wishlistFromLocal = wishlist

}

    const cartLengthElmt = document.querySelector("#cartLength")


    if(cartLengthElmt){

        cartLengthElmt.textContent = cartFromLocal.length

    }
const wishlistLengthElmt = document.querySelector("#wishlistLength")

if(wishlistLengthElmt){

    wishlistLengthElmt.textContent = wishlistFromLocal.length

}

    if(renderProductsElmt){

        renderProducts()

    }


    if(renderCartElmt){

        renderCart()

    }


    if(renderWishlistElmt){

        renderWishlist()

    }

})


