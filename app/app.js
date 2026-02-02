//Import the functions of listeners like the buttons.
import { initListeners } from "./listeners.js";

//Function for GET information from the API.
import { dataBase } from "./api.js";

//Function for watch the cards.
import { renderCards } from "./functions.js";

//Function that have all events of the page.
initListeners()

//Function for GET information from the API.
dataBase()

//Function for watch the cards.
renderCards()