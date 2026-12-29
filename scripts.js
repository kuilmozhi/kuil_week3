
const tasks = [];

const input = document.querySelector("#taskInput");
const addButton = document.querySelector("#addBtn");
const list = document.querySelector("#taskList");
const removeButton = document.querySelector("#removeBtn");

function displayTasks() {

    list.textContent = "";

    for (let i = 0; i < tasks.length; i++) {

        const row = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tasks[i].completed;

        const text = document.createElement("span");
        text.textContent = tasks[i].name;

        checkbox.addEventListener("change", function() {

            tasks[i].completed = checkbox.checked;

            displayTasks();

        });

        row.append(checkbox);
        row.append(text);

        list.append(row);
    }
}

function addTask() {

    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: text,
        completed: false
    });

    input.value = "";

    displayTasks();
}

function removeTask() {

    if (tasks.length === 0) {
        alert("No tasks to remove!");
        return;
    }

    tasks.pop();

    displayTasks();
}

addButton.addEventListener("click", addTask);

removeButton.addEventListener("click", removeTask);

displayTasks();
