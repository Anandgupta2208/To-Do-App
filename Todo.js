let todoList =[];
displayItem();

function addTodo(){
    let inputElement = document.querySelector("#todo-input");
    let dateElement = document.querySelector("#todo-date");
    let todoItem = inputElement.value;
    let todoDate =dateElement.value;
    todoList.push({item : todoItem, dueDate : todoDate});
     inputElement.value = '';
     dateElement.value = '';

     displayItem();
   console.log
    }

function displayItem(){
    let containerElement = document.querySelector('.todo-container');
    let newHtml = '';
 
    for (let i = 0; i < todoList.length; i++){
       let {item, dueDate} = todoList[i];
        newHtml += `
            <span>${item}</span>
             <span>${dueDate}</span>
           <button   class = 'btn-delete' onClick = "todoList.splice(${i}, 1);
           displayItem();
           "> Delete </button>
         `;

    }
    containerElement.innerHTML = newHtml;
}
