//Buttons.
import { deleteProduct, dataBase } from "./api.js";
import { btnAdd, closeData, modalOverlay} from "./elements.js";

//Form.
import { addData, nameData, priceData, descData, editId, imgUrl } from "./elements.js";

//Cards
import { cardContainer } from "./elements.js";

//Functions.
import { saveProduct, toggleAdd, toggleRemove } from "./functions.js";

//Function that have all events of the page.
export function initListeners(){
    //Verify if all the buttons exists.
    if(btnAdd){ //Open the form.
        btnAdd.addEventListener("click", () => {
            toggleRemove(false)
        })
    }

    if(closeData){ //Close the form.
        closeData.addEventListener("click", toggleAdd)
    }

    if(modalOverlay){ //Verify when you click the background and close the form.
        modalOverlay.addEventListener("click", (e) =>{
            if(e.target === modalOverlay){
                toggleAdd()
            }
        })
    }

    if(addData){ //Add product on the API.
        addData.addEventListener("submit", (e) =>{
            e.preventDefault()
            saveProduct()
        })
    }

    if(cardContainer){ //Delete product on the API.
        cardContainer.addEventListener("click", async (e) =>{
            if(e.target.classList.contains("btn-Delete")){
                const id = e.target.getAttribute("data-id");
                if(confirm("¿You want delete it?")){
                    await deleteProduct(id);
                    e.target.closest(".col-12").remove();
                }
            }
        })
    }

    if(cardContainer){ //Edit product on the API.
    cardContainer.addEventListener("click", async (e) =>{
        const id = e.target.getAttribute("data-id");

        if(e.target.classList.contains("btn-Edit")){
            const data = await dataBase()
            const ids = data.find(p => p.id === id)

            if(ids){
                editId.value = ids.id;
                nameData.value = ids.name;
                priceData.value = ids.price;
                descData.value = ids.description;
                imgUrl.value = ids.url || "";
                toggleRemove(true);
            }

        }
    })
}
}
