//URL of the API.
const url = "http://localhost:3000/product"

//Function for GET information from the API.
export async function dataBase() {
    try {
        const response = await fetch(url);
        if(!response.ok) throw new Error("Fail to connect with the api");
        const data = response.json()
        console.log(data)
        return data;
    } catch (error) {
        console.error("Fetch error:", error);
        return []
    }
}

//Function for POST (Add) information on the API.
export async function dataPost(product) {
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(product)
        })
        if(!response.ok) throw new Error("TU NO METE CABRA ZARA BAMBICHE");

    } catch (error) {
        console.log(error)
    }
}

//Function to DELETE information on the API.
export async function deleteProduct(id) {
    try {
        const response = await fetch(`${url}/${id}`, {
            method: "DELETE"
        })

        if(!response.ok) throw new Error("Error to Delete");
        return true
    } catch (error) {
        console.log(error)
        return false
    }
}

//Function to PATCH (Update) information on the API.
export async function editProduct(id, data) {
    try {
        const response = await fetch(`${url}/${id}`, {
            method: "PATCH",
            headers: {"content-type" : "application/json"},
            body: JSON.stringify(data)
        })
        if(!response.ok) throw new Error("Error to update");
        return response.json();
    } catch (error) {
        console.log(error);
        throw error;
    }
}
