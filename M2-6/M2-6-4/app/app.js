const baseURL = "http://localhost:3000"

let menusList = await getData("/restaurant/menus")
displayMenus(menusList)


getDOM("add-menu-btn").addEventListener("click", async () => {
    const baseMenu = {
        number: 0,
        firstCourse: "",
        secondCourse: "",
        dessert: "",
        price: 0
    }
    await displayForm(baseMenu)
})

async function getData(url) {
    const result = await fetch(baseURL + url)
    return await result.json()
}

async function doMethod(url, method, body) {
    const result = await fetch(baseURL + url, {
        method: method,
        headers: {
            "Content-Type": "application/json",

        },
        body: JSON.stringify(body)
    })

    return await result.json()

}

async function fetchHTML(file) {
    let result = await fetch(file)
    return await result.text()
}

function getDOM(id) {
    return document.getElementById(id)
}

function addEventsToButtons(buttonId, eventType, callback) {
    getDOM(buttonId).addEventListener(eventType, callback)
}

async function displayForm(menu) {
    getDOM("menu-0").innerHTML = ""
    displayMenus(menusList)

    let form = await fetchHTML("./menu_form.html")

    getDOM(`menu-${menu.number}`).innerHTML = form
    getDOM(`number-title`).innerText = `Menú ${menu.number}`
    getDOM(`first-input`).value = menu.firstCourse
    getDOM(`second-input`).value = menu.secondCourse
    getDOM(`dessert-input`).value = menu.dessert
    getDOM(`price-input`).value = menu.price

    if (menu.number == 0) {
        getDOM("number-container").innerHTML = `
            <label for="">Numero:</label>
            <input id="number-input" type="text">
        `

        getDOM("accept-btn").addEventListener("click", async () => {
            await addMenu()
        })

    } else {
        getDOM("accept-btn").addEventListener("click", async () => {
            await editMenu(menu.number)
        })
    }


}

async function displayMenus(menusList) {
    getDOM("menus-container").innerHTML = ""
    menusList.forEach(menu => {
        getDOM("menus-container").innerHTML += `
        <div class="menu" id="menu-${menu.number}">
            <div>
                <h2>Menú ${menu.number}</h2>
                <p>${menu.firstCourse}</p>
                <p>${menu.secondCourse}</p>
                <p>${menu.dessert}</p>
                <p>${menu.price} €</p>
            </div>
            <button id="edit-menu-${menu.number}-btn">Editar menú</button>
            <button id="delete-menu-${menu.number}-btn">Borrar menú</button>
        </div>
        `
    });

    menusList.forEach(menu => {
        getDOM(`edit-menu-${menu.number}-btn`).addEventListener("click", () => {
            displayForm(menu)
        })
        getDOM(`delete-menu-${menu.number}-btn`).addEventListener("click", async () => {
            await deleteMenu(menu.number)
        })
    })
}


async function addMenu() {
    let newMenu = {
        number: parseInt(getDOM("number-input").value),
        firstCourse: getDOM("first-input").value,
        secondCourse: getDOM("second-input").value,
        dessert: getDOM("dessert-input").value,
        price: parseFloat(getDOM("price-input").value)
    }

    const result = await doMethod("/restaurant/add-menu", "POST", newMenu)

    if (result.acknowledged) {
        menusList.push(newMenu)
        displayMenus(menusList)
    }
}

async function editMenu(number) {
    let editedMenu = {
        number: number,
        firstCourse: getDOM("first-input").value,
        secondCourse: getDOM("second-input").value,
        dessert: getDOM("dessert-input").value,
        price: parseFloat(getDOM("price-input").value)
    }

    const result = await doMethod("/restaurant/edit-menu", "PUT", editedMenu)

    if (result.modifiedCount == 1) {
        getDOM("form").innerHTML = "<p>Menu actualizado</p>"

        setTimeout(() => {
            menusList.forEach((menu, index) => {
                if (menu.number == editedMenu.number) {
                    menusList[index] = editedMenu
                }
            })
            displayMenus(menusList)
        }, 1500)
    }
}

async function deleteMenu(number) {
    await doMethod("/restaurant/delete-menu", "DELETE", { number: number })

    menusList.forEach((menu, index) => {
        if (menu.number == number) {
            menusList.splice(index, 1)
        }
    })

    displayMenus(menusList)
}


// addEventsToButtons("add-menu-btn", "click", addMenu)
// addEventsToButtons("edit-menu-btn", "click", editMenu)
// addEventsToButtons("delete-menu-btn", "click", deleteMenu)