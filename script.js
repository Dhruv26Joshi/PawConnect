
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


// 2. Display animals on the webpage
function displayAnimals(animalList) {

    const animalContainer = document.getElementById("animal-list");

    animalContainer.innerHTML = "";

    for (let i = 0; i < animalList.length; i++) {

        const animal = animalList[i];

        animalContainer.innerHTML += `
            <div class="animal-card">

                <img src="${animal.image}" alt="${animal.name}">

                <h3>${animal.name}</h3>

                <p>Type: ${animal.type}</p>

                <p>Age: ${animal.age}</p>

                <p>Location: ${animal.location}</p>

                <p>Status: ${animal.status}</p>

                ${
                    animal.status === "Available"
                    ? `<button onclick="selectAnimal(${animal.id})">
                        Adopt Me
                       </button>`
                    : `<button disabled>${animal.status}</button>`
                }

            </div>
        `;
    }

    document.getElementById("animal-count").textContent =
        animalList.length;
}


// 3. Search animals by name or location
function searchAnimals() {

    const searchText = document
        .getElementById("animalSearch")
        .value.toLowerCase()
        .trim();

    const matchingAnimals = [];

    for (let i = 0; i < animals.length; i++) {

        const animal = animals[i];

        if (
            animal.name.toLowerCase().includes(searchText) ||
            animal.location.toLowerCase().includes(searchText) ||
            animal.type.toLowerCase().includes(searchText)
        ) {
            matchingAnimals.push(animal);
        }
    }

    displayAnimals(matchingAnimals);
}


// 4. Filter animals by type and availability
function filterAnimals() {

    const selectedType =
        document.getElementById("animalType").value;

    const selectedStatus =
        document.getElementById("animalStatus").value;

    const filteredAnimals = [];

    for (let i = 0; i < animals.length; i++) {

        const animal = animals[i];

        const typeMatches =
            selectedType === "All" ||
            animal.type === selectedType;

        const statusMatches =
            selectedStatus === "All" ||
            animal.status === selectedStatus;

        if (typeMatches && statusMatches) {
            filteredAnimals.push(animal);
        }
    }

    displayAnimals(filteredAnimals);
}


// 5. Select an animal for adoption
function selectAnimal(animalId) {

    const adoptionDropdown =
        document.getElementById("adopt-animal");

    adoptionDropdown.value = animalId;

    document.getElementById("Adopt").scrollIntoView({
        behavior: "smooth"
    });
}


// 6. Submit an adoption request
function submitAdoption() {

    const selectedId = Number(
        document.getElementById("adopt-animal").value
    );

    let selectedAnimal = null;

    for (let i = 0; i < animals.length; i++) {

        if (animals[i].id === selectedId) {
            selectedAnimal = animals[i];
            break;
        }
    }

    const message =
        document.getElementById("adoption-message");

    if (selectedAnimal === null) {

        message.textContent = "Please select an animal.";

    } else if (selectedAnimal.status !== "Available") {

        message.textContent =
            "Sorry, this animal is not available.";

    } else {

        selectedAnimal.status = "Adoption Pending";

        message.textContent =
            "Your adoption request has been submitted for " +
            selectedAnimal.name + "!";

        displayAnimals(animals);
    }
}

displayAnimals(animals);
