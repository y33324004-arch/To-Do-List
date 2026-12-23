
// TODO 1: Select HTML Elements
const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");
const clearBtn = document.querySelector("#clearBtn");
const filterButtons = document.querySelectorAll(".filter-btn");

// TODO 2: Add New Task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // TODO 3: Create Task Elements
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    // TODO 4: Add Elements to Task
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";
}

// TODO 5: Add Button Event
addBtn.addEventListener("click", addTask);

// TODO 6: Handle Task Events
taskList.addEventListener("click", function(event) {

    const li = event.target.parentElement;

    // Delete Task
    if (event.target.classList.contains("delete-btn")) {
        li.remove();
    }

    // Complete Task
    if (event.target.type === "checkbox") {
        li.classList.toggle("completed");
    }
});

// TODO 7: Filter Tasks
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.dataset.filter;
        const tasks = taskList.querySelectorAll("li");

        tasks.forEach(function(task) {

            const isCompleted = task.classList.contains("completed");

            if (filter === "all") {
                task.style.display = "flex";
            }
            else if (filter === "active") {
                task.style.display = isCompleted ? "none" : "flex";
            }
            else if (filter === "completed") {
                task.style.display = isCompleted ? "flex" : "none";
            }

        });

    });

});

// TODO 8: Clear Completed Tasks
clearBtn.addEventListener("click", function() {

    const completedTasks = taskList.querySelectorAll(".completed");

    completedTasks.forEach(function(task) {
        task.remove();
    });

});
