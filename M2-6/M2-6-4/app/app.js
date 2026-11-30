const baseURL = "http://localhost:3000"

let menusList = await getData(baseURL + "/restaurant/menus")

function getDOM(id) {
    return document.getElementById(id)
}

async function getData(url) {
    const result = await fetch(url)
    return await result.json()
}

function addEventsToButtons(buttonId, eventType, callback) {
    document.getElementById(buttonId).addEventListener(eventType, callback)
}

async function displayMenus(menusList) {
    document.getElementById("menus-container").innerHTML = ""
    menusList.forEach(menu => {
        document.getElementById("menus-container").innerHTML += `
        <div class="menu" id="menu-${menu.number}">
            <div>
                <h2>Menú ${menu.number}</h2>
                <p>${menu.firstCourse}</p>
                <p>${menu.secondCourse}</p>
                <p>${menu.dessert}</p>
                <p>${menu.price} €</p>
            </div>
            <button id="delete-menu-${menu.number}-btn">Borrar menú</button>
        </div>
        `
    });

    menusList.forEach(menu => {
        getDOM("delete-menu-${menu.number}-btn").addEventListener("click" , async () => {
            await deleteMenu(menu.number)
        })
    })
}


async function addMenu() {
    // Terminar para que el push lo haga solo si ese menu numero de menu no eiste en la db
    
    let newMenu = {
        number: parseInt(getDOM("number-input").value),
        firstCourse: getDOM("first-input").value,
        secondCourse: getDOM("second-input").value,
        dessert: getDOM("dessert-input").value,
        price: parseFloat(getDOM("price-input").value)
    }    

    await fetch(baseURL + "/restaurant/add-menu", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newMenu)
    })    

    menusList.push(newMenu)
    displayMenus(menusList)
}

async function editMenu() {
    console.log("editar");
    
}

async function deleteMenu(number) {
    const result = await fetch(baseURL + "/restaurant/delete-menu", {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({number: number})
    })

    return await result.json()
}

displayMenus(menusList)
addEventsToButtons("add-menu-btn", "click", addMenu)
addEventsToButtons("edit-menu-btn", "click", editMenu)
// addEventsToButtons("delete-menu-btn", "click", deleteMenu)