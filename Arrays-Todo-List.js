let todoList=[];
renderTodo();
function renderTodo(){
    let todoListHTML='';
    for(let i=0;i<todoList.length;i++){
        const todoObj=todoList[i];
        const{name,dueDate}=todoObj
        const html=`
        <div>${name}</div>
        <div> ${dueDate}</div>
        <button onclick="
        todoList.splice(${i},1);
        renderTodo();
        " class="delete-btn">Delete</button>
        `;
        todoListHTML+=html;
    }
    document.querySelector('.js-todo-list').innerHTML=todoListHTML;
}
function addTodo(){
    const inputElement=document.querySelector('.js-name-input');
    const name=inputElement.value;
    const dateInputElement=document.querySelector('.js-date-input');
    const dueDate=dateInputElement.value;
    todoList.push({
        name,
        dueDate
    });
    inputElement.value=``;
    renderTodo();
}