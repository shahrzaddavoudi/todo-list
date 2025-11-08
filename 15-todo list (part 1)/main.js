const addTodoButton = document.getElementById("add-todo-btn");
const addInput = document.getElementById("add-input");
const todoList = document.getElementById("todo-list");
const editformwrapper= document.getElementById("edit-form-wrapper")
const editInput = document.getElementById("edit-input")
const editform =document.getElementById("edit-form")
const alertText= document.querySelector(".alert-text")

const  todos= []

const displayTodos =()=>{
   todoList.innerHTML =""
 

 todos.forEach((todo, index) =>{
  const todoItem = document.createElement("li")
  todoItem.classList="todo-item"
  
  todoItem.innerHTML=`

  <span  class="todo-text">${todo}</span>
  <button type ='button'  class="todo-btn"  id="edit-btn"  data-index=${index}   onclick='editTodo(this)'>

  <i class="fa fa-edit"></i>
  </button>

   <button type ='button'  class="todo-btn"  id="delete-btn"  data-index=${index} onclick='dataTodo(this)'>

  <i class="fa fa-trash"></i>
  </button>
  `
  ;
  todoList.appendChild(todoItem)
})
if(todos.length===0){
  alertText.classList.add("show-alert-text")
  alertText.textContent="todo list is empty"
}

}

displayTodos()
addTodoButton.addEventListener('click', (e)=>{
  e.preventDefault()

  const value = addInput.value.trim()
  if(  value !== ""){
   
    todos.push(value)
addInput.value=""
displayTodos()
   addInput.value=""
   alertText.classList.remove("show-alert-text")
  }else{
 alertText.classList.add("show-alert-text")
 alertText.classList.add("alert-animation")
 alertText.textContent="for god sake write something😒"
 alertText.addEventListener("animationend", ()=>{
  alertText.classList.remove("alert-animation")
 })

    

  }
  

})



const dataTodo=(btn)=>{
  const data= btn.dataset.index;
  todos.splice(data,1)

  displayTodos()
  
  
}



const editTodo =(btn)=>{
  const index= btn.dataset.index;
editformwrapper.classList.add("show-form")
editInput.value=todos[index]
editInput.dataset.index=index;
editInput.focus()
  

}


editform.addEventListener('submit', (e)=>{
  e.preventDefault()
  editformwrapper.classList.remove("show-form")
  const todoIndex= editInput.dataset.index;
  todos[todoIndex]= editInput.value;
  
if(editInput.value === ""){
  alertText.classList.add("show-alert-text")
  alertText.textContent="todo list is empty"
return
  
};

  displayTodos()
})


editformwrapper.addEventListener("click", (e)=>{
  const id =e.target.getAttribute("id")

  if(id ==='edit-form-wrapper'){
  editformwrapper.classList.remove("show-form")
  editInput.value=""
  }

})