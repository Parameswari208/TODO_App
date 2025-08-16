const todoInput = document.querySelector(".todo-input");  // input box
const todoButton = document.querySelector(".todo-button");  // add button
const todoList = document.querySelector(".todo-list");   // task list (ul)
const filterOption = document.querySelector(".filter-todo");  // dropdown filter

document.addEventListener("DOMContentLoaded", getLocalTodos); // load saved todos
todoButton.addEventListener("click", addTodo); // add new task
todoList.addEventListener("click", deleteCheck); // delete/complete task
filterOption.addEventListener("change", filterTodo); // filter tasks

function addTodo(event) {
    event.preventDefault(); // prevent form refresh
    const todoDiv = document.createElement("div"); // create wrapper
    todoDiv.classList.add("todo");

    const newTodo = document.createElement("li"); // task text
    newTodo.innerText = todoInput.value; 
    newTodo.classList.add("todo-item");
    todoDiv.appendChild(newTodo);

    //ADDING TO LOCAL STORAGE 
    saveLocalTodos(todoInput.value);
    
      // completed button
    const completedButton = document.createElement("button");
    completedButton.innerHTML = '<i class="fas fa-check-circle"></li>';
    completedButton.classList.add("complete-btn");
    todoDiv.appendChild(completedButton);

     // delete button
    const trashButton = document.createElement("button");
    trashButton.innerHTML = '<i class="fas fa-trash"></li>';
    trashButton.classList.add("trash-btn");
    todoDiv.appendChild(trashButton);
    
    todoList.appendChild(todoDiv);
    todoInput.value = "";
}

function deleteCheck(e) {
    const item = e.target;

    if(item.classList[0] === "trash-btn") { //delete
        const todo = item.parentElement;
        todo.classList.add("slide"); //animation

        removeLocalTodos(todo);
        todo.addEventListener("transitionend", function() {
            todo.remove(); //remove after animation
        });
    }

    if(item.classList[0] === "complete-btn") { //mark-complete
        const todo = item.parentElement;
        todo.classList.toggle("completed"); //toggle-class
    }
}

//Filter-Tasks
function filterTodo(e) {
    const todos = todoList.childNodes;
    todos.forEach(function(todo) {
        switch(e.target.value) {
            case "all": 
                todo.style.display = "flex";
                break;
            case "completed": 
                if(todo.classList.contains("completed")) {
                    todo.style.display = "flex";
                } else {
                    todo.style.display = "none";
                }
                break;
            case "incomplete":
                if(!todo.classList.contains("completed")) {
                    todo.style.display = "flex";
                } else {
                    todo.style.display = "none";
                }
                break;
        }
    });
}

//Local_Storage
function saveLocalTodos(todo) {
    let todos;
    if(localStorage.getItem("todos") === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }
    todos.push(todo);
    localStorage.setItem("todos", JSON.stringify(todos));
}

function getLocalTodos() {
    let todos;
    if(localStorage.getItem("todos") === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }
    todos.forEach(function(todo) {

         // same code as addTodo, but without saving again
        const todoDiv = document.createElement("div");
        todoDiv.classList.add("todo");
        const newTodo = document.createElement("li");
        newTodo.innerText = todo;
        newTodo.classList.add("todo-item");
        todoDiv.appendChild(newTodo);

        const completedButton = document.createElement("button");
        completedButton.innerHTML = '<i class="fas fa-check-circle"></li>';
        completedButton.classList.add("complete-btn");
        todoDiv.appendChild(completedButton);

        const trashButton = document.createElement("button");
        trashButton.innerHTML = '<i class="fas fa-trash"></li>';
        trashButton.classList.add("trash-btn");
        todoDiv.appendChild(trashButton);

        todoList.appendChild(todoDiv);
    });
}

function removeLocalTodos(todo) {
    let todos;
    if(localStorage.getItem("todos") === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }

    const todoIndex = todo.children[0].innerText; // get text of li
    todos.splice(todos.indexOf(todoIndex), 1); //remove from arrray
    localStorage.setItem("todos", JSON.stringify(todos));
}

//add To-do->Add New Tasks
//DeleteCheck() → Deletes/marks task completed.
//filterTodo() → Filters tasks (all, completed, incomplete).
//saveLocalTodos() & getLocalTodos() → Save/load tasks in browser.
//removeLocalTodos() → Remove tasks from storage.