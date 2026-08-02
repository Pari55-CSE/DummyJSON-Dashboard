console.log("Users page loaded successfully!");

const loader = document.getElementById("loader");
const usersContainer = document.getElementById("usersContainer");
const searchInput = document.getElementById("search");
const genderFilter = document.getElementById("genderFilter");
const sortSelect = document.getElementById("sort");

let allUsers = [];

function updateUsers() {

    let users = [...allUsers];

    // Search
    const searchText = searchInput.value.toLowerCase();

    users = users.filter(user => {
        const fullName =
            `${user.firstName} ${user.lastName}`.toLowerCase();

        return fullName.includes(searchText);
    });

    // Gender Filter
    if (genderFilter.value !== "all") {
        users = users.filter(user =>
            user.gender === genderFilter.value
        );
    }

    // Sorting
    if (sortSelect.value === "az") {

        users.sort((a, b) =>
            a.firstName.localeCompare(b.firstName)
        );

    } else if (sortSelect.value === "za") {

        users.sort((a, b) =>
            b.firstName.localeCompare(a.firstName)
        );
    }

    displayUsers(users);
}

async function fetchUsers() {
    try {

        loader.style.display = "block";

        const response = await fetch("https://dummyjson.com/users");
        const data = await response.json();

        // Temporary delay for testing
        await new Promise(resolve => setTimeout(resolve, 3000));

        allUsers = data.users;

        loader.style.display = "none";

        updateUsers();

    } catch (error) {

        loader.style.display = "none";
        usersContainer.innerHTML = "<h2>Failed to load users!</h2>";
        console.error(error);
    }
}

function displayUsers(users) {

    usersContainer.innerHTML = "";

    if(users.length===0){
    usersContainer.innerHTML="<h2>No Data Found</h2>";
    return;
}

    users.forEach(user => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${user.image}" alt="${user.firstName}">
            <h2>${user.firstName} ${user.lastName}</h2>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
            <p><strong>Gender:</strong> ${user.gender}</p>
            <p><strong>Company:</strong> ${user.company.name}</p>
        `;

        usersContainer.appendChild(card);
    });
}

searchInput.addEventListener("input", () => {

    const searchText = searchInput.value.toLowerCase();

    const filteredUsers = allUsers.filter(user => {

        const fullName =
            `${user.firstName} ${user.lastName}`.toLowerCase();

        return fullName.includes(searchText);

    });

    displayUsers(filteredUsers);

});

searchInput.addEventListener("input", updateUsers);

genderFilter.addEventListener("change", updateUsers);

sortSelect.addEventListener("change", updateUsers);

fetchUsers();