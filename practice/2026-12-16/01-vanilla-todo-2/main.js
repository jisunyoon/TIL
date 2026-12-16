// 주제: 바닐라 투두 ② 완료 · localStorage · 필터
// 날짜: 2026-12-16
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoFilter = document.getElementById("todo-filter");

let todos = JSON.parse(localStorage.getItem('todos') || '[]');
let currentFilter = "all";

function handleDelete(id){
    todos = todos.filter((item) => item.id !== id);
    saveTodos();
    renderTodos();
};

function handleToggle(id){
    const todo = todos.find((item) => item.id === id)
    if(todo.done === true){
        todo.done = false;
    }else{
        todo.done = true;
    }
    saveTodos();
    renderTodos();
}
function handleFilter(e){
    const filter = e.target.dataset.filter;
    if(!filter) return;
    currentFilter = filter;
    todoFilter.querySelector(".active").classList.remove("active");
    e.target.classList.add("active");
    renderTodos();
}

function createTodo(todo){
    const input  = document.createElement("input");
    const li = document.createElement("li");
    const span = document.createElement("span");
    const button = document.createElement("button");
    input.type = "checkbox";
    button.type = "button";
    span.textContent = todo.text;
    button.textContent = "삭제";
    li.appendChild(input);
    li.appendChild(span);
    li.appendChild(button);
    todoList.appendChild(li);
    input.checked = todo.done;
    if(todo.done === true){
        li.classList.add("done")
    }

    button.addEventListener("click", () => handleDelete(todo.id));
    input.addEventListener("change", () => handleToggle(todo.id))
}

function saveTodos(){
    localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodos(){
    todoList.innerHTML = "";
    let visibleTodos = todos;

    if(currentFilter === "active"){
        visibleTodos = visibleTodos.filter((item) => item.done === false);
    }else if (currentFilter === "done"){
        visibleTodos = visibleTodos.filter((item) => item.done === true);
    }
    for(let i = 0; i < visibleTodos.length; i++){
        createTodo(visibleTodos[i]);
    }
}

function handleSubmit(e){
    e.preventDefault();
    const text = todoInput.value.trim();
    if(text === ""){
        return;
    }
    todos.push({
        id: Date.now(),
        text: text,
        done: false
    })
    //console.log(todos);
    saveTodos();
    renderTodos();
    todoInput.value = "";
}
todoForm.addEventListener("submit", handleSubmit);
todoFilter.addEventListener("click", handleFilter);
renderTodos();
