//Array to store the loot

const loot = [];

//declared variables at the top

let input = "";
let value = 0;
let quantity = 1;

//Variables that are from html
const partyInput = document.getElementById("partySize");
const nameInput = document.getElementById("lootName");
const valueInput = document.getElementById("lootValue");
const quantityInput = document.getElementById("lootQuantity");
const addButton = document.getElementById("addLootButton");
const splitButton = document.getElementById("splitLootButton");
const partyMessage = document.getElementById("partyMessage");
const lootMessage = document.getElementById("lootMessage");
const noLootMessage = document.getElementById("noLootMessage");
const lootTable = document.getElementById("lootTable");
const lootRows = document.getElementById("lootRows");
const totalRow = document.getElementById("totalRow");
const totalLoot = document.getElementById("totalLoot");
const splitResults = document.getElementById("splitResults");
const splitTotal = document.getElementById("splitTotal");
const perMember = document.getElementById("perMember");


//using function to ensure that the code runs when ever the add button is pressed
function addLoot(event){

    //stops page from reloading
    event.preventDefault();

    //reads the loots name and value
    input = nameInput.value.trim();
    value = Number(valueInput.value);
    quantity = Number(quantityInput.value);

    //checks that name and values will work
    if(input === ""){
        lootMessage.textContent = "Please enter a loot name.";

    }else if(valueInput.value === "" || !Number.isFinite(value)){
        lootMessage.textContent = "Loot value must be a valid number.";

    }else if(value < 0){
        lootMessage.textContent = "Loot value cannot be negative.";

    }else if(quantityInput.value === "" || !Number.isInteger(quantity) || quantity < 1){
        lootMessage.textContent = "Quantity must be a whole number of at least 1.";
    
    }else{
        //this makes it so that once the input is accepted the old messages will go away
        lootMessage.textContent = "";

        //Creates a object for the loot to enter into the array
        const item = {name: input, value: value, quantity: quantity};
        loot.push(item);

        //Clear the form and brings cursor back to the box
        nameInput.value = "";
        valueInput.value = "";
        quantityInput.value = "1";
        nameInput.focus();

        updateUI();
    }
}

//This removes the chosen item from the array then refreshes the new page
function removeLoot(index){
    loot.splice(index, 1);

    updateUI();
}

//The function will refresh the page (the loot array and party size)
//The total and rendering will now be done in this function
function updateUI(){

    //This calculates the totals
    let totalValue = 0;

    for(let i =0; i < loot.length; i++){
        totalValue = totalValue + loot[i].value * loot[i].quantity;
    }

    //Render the loot list starting with old items first and then adding new ones
    lootRows.textContent = "";

    for(let i = 0; i < loot.length; i++){
        const row = document.createElement("div");
        row.className = "loot-row";

        const nameCell = document.createElement("div");
        nameCell.className = "loot-cell";
        nameCell.textContent = loot[i].name;

        const valueCell = document.createElement("div");
        valueCell.className = "loot-cell";
        valueCell.textContent = loot[i].value.toFixed(2);

        const quantityCell = document.createElement("div");
        quantityCell.className = "loot-cell";
        quantityCell.textContent = loot[i].quantity;

        const actionCell = document.createElement("div");
        actionCell.className = "loot-cell loot-actions";

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.textContent = "Remove";
        removeBtn.setAttribute("aria-label", "Remove " + loot[i].name);
        removeBtn.addEventListener("click", function(){
            removeLoot(i);
        });

        actionCell.appendChild(removeBtn);

        row.appendChild(nameCell);
        row.appendChild(valueCell);
        row.appendChild(quantityCell);
        row.appendChild(actionCell);

        lootRows.appendChild(row);
    }

    //This calculates the loot split if the party size is a whole number of at least 1
    const partySize = Number(partyInput.value);
    let partyValid = false;
    let share = 0;

    if(partyInput.value !== "" && Number.isInteger(partySize) && partySize >= 1){
        partyValid = true;
        share = totalValue / partySize;
    }

    totalLoot.textContent = totalValue.toFixed(2);
    splitTotal.textContent = totalValue.toFixed(2);
    perMember.textContent = share.toFixed(2);

    //Checks to see if there is loot to split and if there is a valid number of party members
    if(loot.length === 0 || !partyValid){
        splitButton.disabled = true;

    }else{
        splitButton.disabled = false;
    }

    //show results
    if(loot.length === 0){
        noLootMessage.classList.remove("hidden");
        lootTable.classList.add("hidden");
        totalRow.classList.add("hidden");

    }else{
        noLootMessage.classList.add("hidden");
        lootTable.classList.remove("hidden");
        totalRow.classList.remove("hidden");
    }

    //This will split the results when parameters are met
    if(loot.length > 0 && partyValid){
        splitResults.classList.remove("hidden");

    }else{
        splitResults.classList.add("hidden");
    }

    //Message to user why the loot split is off if the party size is a problem
    if(partyValid){
        partyMessage.textContent = "";

    }else if(partyInput.value !== ""){
        partyMessage.textContent = "Party size must be a whole number of at least 1.";

    }else if(loot.length > 0){
        partyMessage.textContent = "Enter the number of party members to split the loot.";

    }else{
        partyMessage.textContent = "";
    }
}

//This will check to see when the button is clicked and will run the buttons program
addButton.addEventListener("click", addLoot);
splitButton.addEventListener("click", updateUI);
partyInput.addEventListener("input", updateUI);

//Creates the empty page
updateUI();