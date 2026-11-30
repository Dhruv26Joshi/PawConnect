
"use strict";

// 1. Array of animal objects
const animals = [
    {
        id: 1,
        name: "Bruno",
        type: "Dog",
        age: "2 years",
        location: "Phagwara",
        status: "Available",
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Milo",
        type: "Cat",
        age: "1 year",
        location: "Jalandhar",
        status: "Available",
        image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Rocky",
        type: "Dog",
        age: "3 years",
        location: "Ludhiana",
        status: "Under Treatment",
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Luna",
        type: "Cat",
        age: "6 months",
        location: "Phagwara",
        status: "Available",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Sheru",
        type: "Dog",
        age: "4 years",
        location: "Jalandhar",
        status: "Available",
        image: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Coco",
        type: "Dog",
        age: "1 year",
        location: "Ludhiana",
        status: "Adoption Pending",
        image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=600&q=80"
    }
];


// 2. Variables for website statistics
let rescueCount = 0;
let adoptionCount = 0;

const rescueReports = [];
const adoptionRequests = [];


// 3. Update website statistics
function updateStats() {

    document.getElementById("animal-count").textContent =
        animals.length;

    document.getElementById("rescue").textContent =
        rescueCount;

    document.getElementById("adopt").textContent =
        adoptionCount;
}


// 4. Display animal cards
function displayAnimals(animalList) {

    const animalContainer = document.getElementById("animal-list");

    animalContainer.innerHTML = "";

    if (animalList.length === 0) {

        animalContainer.innerHTML =
            "<p class='empty-message'>No animals found. Try another search.</p>";

        return;
    }

    for (let i = 0; i < animalList.length; i++) {

        const animal = animalList[i];

        let buttonHTML = "";

        if (animal.status === "Available") {

            buttonHTML =
                `<button class="adopt-button" data-id="${animal.id}">
                    Adopt Me
                </button>`;

        } else {

            buttonHTML =
                `<button disabled>${animal.status}</button>`;
        }

        animalContainer.innerHTML += `
            <div class="animal-card">

                <img src="${animal.image}" alt="${animal.name}">

                <h3>${animal.name}</h3>

                <p>Type: ${animal.type}</p>

                <p>Age: ${animal.age}</p>

                <p>Location: ${animal.location}</p>

                <p>Status: ${animal.status}</p>

                ${buttonHTML}

            </div>
        `;
    }

    // Add click events to adoption buttons
    const buttons = animalContainer.querySelectorAll(".adopt-button");

    for (let i = 0; i < buttons.length; i++) {

        buttons[i].addEventListener("click", function() {

            selectAnimal(Number(buttons[i].getAttribute("data-id")));

        });
    }
}


// 5. Search and filter animals together
function filterAnimals() {

    const searchText = document.getElementById("animalSearch")
        .value.toLowerCase().trim();

    const selectedType = document.getElementById("animalType").value;

    const selectedStatus = document.getElementById("animalStatus").value;

    const filteredAnimals = [];

    for (let i = 0; i < animals.length; i++) {

        const animal = animals[i];

        const nameMatch =
            animal.name.toLowerCase().includes(searchText);

        const locationMatch =
            animal.location.toLowerCase().includes(searchText);

        const typeMatch =
            animal.type.toLowerCase().includes(searchText);

        const searchMatch =
            nameMatch || locationMatch || typeMatch;

        const selectedTypeMatch =
            selectedType === "All" || animal.type === selectedType;

        const selectedStatusMatch =
            selectedStatus === "All" || animal.status === selectedStatus;

        if (searchMatch && selectedTypeMatch && selectedStatusMatch) {

            filteredAnimals.push(animal);
        }
    }

    displayAnimals(filteredAnimals);
}


// 6. Select an animal for adoption
function selectAnimal(animalId) {

    const adoptionDropdown = document.getElementById("adopt-animal");

    adoptionDropdown.value = animalId;

    document.getElementById("Adopt").scrollIntoView({
        behavior: "smooth"
    });
}


// 7. Handle rescue report form
const reportForm = document.getElementById("report-form");

reportForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const reporter = document.getElementById("reporter").value.trim();

    const animalType = document.getElementById("report-type").value;

    const location = document.getElementById("location").value.trim();

    const condition = document.getElementById("condition").value;

    const message = document.getElementById("rescue-message");

    if (reporter === "" || animalType === "" ||
        location === "" || condition === "") {

        message.textContent = "Please fill in all required details.";

    } else {

        const newReport = {
            name: reporter,
            type: animalType,
            location: location,
            condition: condition
        };

        rescueReports.push(newReport);

        rescueCount++;

        updateStats();

        message.textContent =
            "Your rescue report has been submitted successfully!";

        reportForm.reset();
    }
});


// 8. Handle adoption form
const adoptionForm = document.querySelector(".adoption-form");

adoptionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const selectedId = Number(
        document.getElementById("adopt-animal").value
    );

    const message = document.getElementById("adoption-message");

    let selectedAnimal = null;

    for (let i = 0; i < animals.length; i++) {

        if (animals[i].id === selectedId) {

            selectedAnimal = animals[i];

            break;
        }
    }

    if (selectedAnimal === null) {

        message.textContent = "Please select an animal.";

    } else if (selectedAnimal.status !== "Available") {

        message.textContent =
            "Sorry, this animal is not available.";

    } else {

        const newRequest = {
            animalName: selectedAnimal.name,
            status: "Submitted"
        };

        adoptionRequests.push(newRequest);

        selectedAnimal.status = "Adoption Pending";

        adoptionCount++;

        updateStats();

        displayAnimals(animals);

        message.textContent =
            "Your adoption request for " +
            selectedAnimal.name +
            " has been submitted successfully!";

        adoptionForm.reset();
    }
});


// 9. Connect search and filter controls
document.getElementById("animalSearch")
    .addEventListener("input", filterAnimals);

document.getElementById("animalType")
    .addEventListener("change", filterAnimals);

document.getElementById("animalStatus")
    .addEventListener("change", filterAnimals);


// 10. Display animals when website opens
displayAnimals(animals);

updateStats();
