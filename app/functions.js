//Import elements for interact with it.
import { addData, nameData, priceData, descData, modalOverlay, cardContainer, imgUrl, formTitle, saveData, editId, addMessage} from "./elements.js";

//Import functions of the APIs
import { dataBase, dataPost, editProduct } from "./api.js";

//Remove de class from the form called hidden-form.
export function toggleRemove(edit = false){
    modalOverlay.classList.remove("hidden-Form");
    formTitle.innerText = edit ? "Edit Your Product" : "Add Your Product"
    saveData.innerText = edit ? "Update" : "Add"
}

//Add de class from the form called hidden-form.
export function toggleAdd(){
    modalOverlay.classList.add("hidden-Form");
    addData.reset()
}

//Function for save the products or edit.
export async function saveProduct(){

    const currentProducts = await dataBase()

    const isedit = editId.value;
    const productData = {
        name: nameData.value.toLowerCase(),
        price: priceData.value.toLowerCase(),
        description: descData.value.toLowerCase(),
        url: imgUrl.value
    }

    const exist = currentProducts.some(product => 
        product.name.toLowerCase() === productData.name.toLowerCase() && product.id != isedit);
    
    if(exist){
        addMessage.textContent ="The product name already exists!";
        addMessage.style.color = "red";
        setTimeout(() => {
            addMessage.textContent= "";
        }, 3000);
        return
    }

    try {
        if(isedit){
            editProduct(isedit, productData)
        }
        else{
            dataPost(productData);
        }
        toggleAdd()
    } catch (error) {
        console.log(error)
    }
}

//FUnction for render the cards of products.
export async function renderCards() {
    const currentCards = await dataBase()
    cardContainer.innerHTML = "";
    
    currentCards.forEach(element => {
        const colWrapper = document.createElement("div");
        colWrapper.className = "col-12 col-md-4 col-lg-3";

        const cardProduct = document.createElement("div");
        cardProduct.className = "card h-100 shadow border-0"
        
        cardProduct.innerHTML= `<img class="card-img-top" src="${element.url}" alt="Card image cap">
            <div class="card-body row p-3">
                <div class="card-title d-flex justify-content-between align-items-center">
                <h3 class="fw-bold">${element.name}</h3>
                <h3 class="text-success">$${element.price}</h3>
                </div>
                <p class="card-text text-secondary">${element.description}</p>
            </div>`
        
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn btn-Interactive text-center fw-bold fs-5 btn-Delete";
        deleteBtn.setAttribute("data-id", element.id)
        deleteBtn.innerText = "Delete"

        const editBtn = document.createElement("button");
        editBtn.className = "btn btn-Interactive text-center fw-bold fs-5 btn-Edit";
        editBtn.setAttribute("data-id", element.id)
        editBtn.innerText = "Edit"

        colWrapper.appendChild(cardProduct)
        cardContainer.appendChild(colWrapper);
        cardProduct.appendChild(editBtn)
        cardProduct.appendChild(deleteBtn);
    });
}