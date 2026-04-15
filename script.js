let users = [];

// SELECT ELEMENTS
let nameInput = document.getElementById("nameInput");
let addBtn = document.getElementById("addBtn");
let clearBtn = document.getElementById("clearBtn");
let userList = document.getElementById("userList");

// EVENT LISTENERS
addBtn.addEventListener("click", handleAdd);
clearBtn.addEventListener("click", clearInput);
nameInput.addEventListener("input", handleTyping);

// HANDLE ADD
function handleAdd() {
    let name = nameInput.value;

    if (name === "") {
        alert("Enter name");
        return;
    }

    let user = {
        id: Math.floor(Math.random() * 1000),
        name: name
    };

    users.push(user);

    renderUsers();
    clearInput();
}

// RENDER USERS
function renderUsers() {
    userList.innerHTML = "";

    for (let i = 0; i < users.length; i++) {

        let li = document.createElement("li");

        li.innerText = "ID: " + users[i].id + " | Name: " + users[i].name;

        // DELETE BUTTON
        let btn = document.createElement("button");
        btn.innerText = " Delete";

        btn.addEventListener("click", function() {
            deleteUser(i);
        });

        li.appendChild(btn);
        userList.appendChild(li);
    }
}

// DELETE USER
function deleteUser(index) {
    users.splice(index, 1);
    renderUsers();
}

// CLEAR INPUT
function clearInput() {
    nameInput.value = "";
}

// INPUT EVENT
function handleTyping() {
    console.log("User typing:", nameInput.value);
}
