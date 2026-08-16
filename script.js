// ==========================================
// To-Do List Application
// ==========================================


// Get HTML elements

const taskInput = document.getElementById("taskInput");

const addButton = document.getElementById("addButton");

const taskList = document.getElementById("taskList");

const emptyMessage = document.getElementById("emptyMessage");


// ==========================================
// Get Tasks From Local Storage
// ==========================================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// ==========================================
// Display Tasks
// ==========================================

function displayTasks() {

    taskList.innerHTML = "";


    // Show empty message

    if (tasks.length === 0) {

        emptyMessage.style.display = "block";

        return;
    }


    emptyMessage.style.display = "none";


    // Create each task

    tasks.forEach(function(task, index) {

        // Main task div

        const taskDiv = document.createElement("div");

        taskDiv.className = "task";


        // Left section

        const leftDiv = document.createElement("div");

        leftDiv.className = "task-left";


        // Checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.className = "task-checkbox";

        checkbox.checked = task.completed;


        // Task title

        const title = document.createElement("span");

        title.className = "task-title";

        title.textContent = task.title;


        // Completed style

        if (task.completed) {

            title.classList.add("completed");

        }


        // Checkbox event

        checkbox.addEventListener("change", function() {

            tasks[index].completed = checkbox.checked;

            saveTasks();

            displayTasks();

        });


        // Delete button

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-button";

        deleteButton.textContent = "Delete";


        // Delete event

        deleteButton.addEventListener("click", function() {

            deleteTask(index);

        });


        // Add elements

        leftDiv.appendChild(checkbox);

        leftDiv.appendChild(title);

        taskDiv.appendChild(leftDiv);

        taskDiv.appendChild(deleteButton);

        taskList.appendChild(taskDiv);

    });

}


// ==========================================
// Add Task
// ==========================================

function addTask() {

    const title = taskInput.value.trim();


    // Check empty task

    if (title === "") {

        alert("Please enter a task.");

        return;
    }


    // Create task

    const newTask = {

        title: title,

        completed: false

    };


    // Add to array

    tasks.push(newTask);


    // Save

    saveTasks();


    // Clear input

    taskInput.value = "";


    // Display

    displayTasks();


    // Put cursor back in input

    taskInput.focus();

}


// ==========================================
// Delete Task
// ==========================================

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    displayTasks();

}


// ==========================================
// Save Tasks
// ==========================================

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


// ==========================================
// Add Button
// ==========================================

addButton.addEventListener("click", function() {

    addTask();

});


// ==========================================
// Enter Key
// ==========================================

taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});


// ==========================================
// Load Tasks When Page Opens
// ==========================================

displayTasks();