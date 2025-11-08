let todoInput = document.querySelector(".inputfield");
let todoButton = document.querySelector(".butn");
let showTodo = document.querySelector(".todocontainer");
let todo;
let todolist = [];
//creatig unique id using funcion uuid funcion

function uuidv4() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0,
      v = c == "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

todoButton.addEventListener("click", (e) => {
  e.preventDefault();
  todo = todoInput.value;
  todolist.push({ id: uuidv4(), todo, isCompleted: false });

  Showlist(todolist);
  todoInput.value = "";
});

showTodo.addEventListener("click", (e) => {
  let key = e.target.dataset.key;
  let delbutton = e.target.dataset.todokey;
  todolist = todolist.map((todo) =>
    todo.id === key ? { ...todo, isCompleted: !todo.isFinite } : todo
  );
  todolist = todolist.filter((todo) => todo.id !== delbutton);
  Showlist(todolist);
});

function Showlist(todolist) {
  showTodo.innerHTML = todolist
    .map(
      ({ id, todo, isCompleted }) => `  <div  class="divclass">
          <input type="checkbox"class="box"  data-key="${id}" ${
        isCompleted ? checktodo : ""
      } id="item-${id}"/> <label class="listtodo label-text t-pointer ${
        isCompleted ? checktodo : ""
      }"data-key="${id}" for="item-${id}">${todo}</label>
    
         <button class=" button cursor" id="dlbtn" data-todokey=${id}  >Delete</button>
        </div> `
    )
    .join("");
}
Showlist(todolist);
