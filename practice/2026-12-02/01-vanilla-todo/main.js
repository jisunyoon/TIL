// 주제: 바닐라 투두 ① 추가 · 삭제
// 날짜: 2026-12-02
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

function handleDelete(e){
    const li = e.target.parentElement;
    li.remove();
};

function createTodo(text){
    const li = document.createElement("li");
    const span = document.createElement("span");
    const button = document.createElement("button");
    button.type = "button";
    span.textContent = text;
    button.textContent = "삭제";
    li.appendChild(span);
    li.appendChild(button);
    todoList.appendChild(li);

    button.addEventListener("click", handleDelete);
}

function handleSubmit(e){
    e.preventDefault();
    const text = todoInput.value.trim();
    if(text === ""){
        return;
    }
    createTodo(text);
    todoInput.value = "";
}
todoForm.addEventListener("submit", handleSubmit);
