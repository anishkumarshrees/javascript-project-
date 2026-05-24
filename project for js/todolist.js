const task=[]


const addTask = () => {
    const taskInput=document.getElementById('todoInput');
    const taskValue = taskInput.value;
   //checking if input is empty or not
    if(taskValue.trim()!==""){
        //add task
        task.push({
            text:taskValue,
            completed:false

        });
        //to clear the input field after adding the task
        taskInput.value="";
        updateTodoList();


        
    }
}

function updateTodoList() {
       // Implementation for updating tasks
       const todoList=document.getElementById('todoList');
       //clear existing list items before updating
         todoList.innerHTML="";
       
       //to loop through the task array and create a list item for each task and append it to the todoList
       task.forEach((task)=>{
       const listItem= document.createElement('li');
       listItem.textContent=task.text 
       listItem.className=task.completed ?'completed':'';

       listItem.onclick=function(){
           toogleCompleted(task);
        }
        todoList.appendChild(listItem);
    })
    //function to update the task count
    updateAggregrate()
}
function toogleCompleted(task){
task.completed=!task.completed
updateTodoList()
}


// const totalTasks=document.getElementById(
// 'totalTasks'
// );
// const completedTasks=document.getElementById(
//     'completedTasks'
// );
// const updateTaskCount=(totalTask, completedTask)=>{
//     totalTasks.textContent=totalTask;
//     completedTasks.textContent=completedTask;
//     return totalTask

// },{textContent: 0, completedTasks:0}

function updateAggregrate(){
    const totalTasks=document.getElementById('totalTasks');
    const completedTasks=document.getElementById('completedTasks');
    const total =task.length
    const completedTask=task.reduce((acc,task)=>{
        return task.completed ? acc + 1 : acc
    },0)

    totalTasks.textContent=total;
    completedTasks.textContent=completedTask;
}
//to search for a task in the todo list and filter the tasks based on the search input and update the todo list with the filtered tasks. it is used to create a new array with only the tasks that match the search input and to update the todo list with the filtered tasks. it is also used to avoid mutating the original array and to create a new array with only the filtered tasks. it is also used to make the code more concise and easier to read.
function filterTask(){
    const searchInput=document.getElementById('searchInput')
    const searchValue=searchInput.value.toLowerCase();

  const filteredTask=  task.filter((task)=>{
        return task.text.toLowerCase().includes(searchValue)
    })
//update todo list with filtered tasks
updateTodoListWithFilteredTask(filteredTask)
}
function updateTodoListWithFilteredTask(filteredTask){
    const todoList=document.getElementById('todoList');
    //clear existing list items before updating
    todoList.innerHTML="";
    //add filtered tasks to the todo list
    filteredTask.forEach((task)=>{
        const listItem= document.createElement('li');
       listItem.textContent=task.text 
       listItem.className=task.completed ?'completed':'';

       listItem.onclick=function(){
           toogleCompleted(task);
        }
        todoList.appendChild(listItem);
    })
    //function to update the task count
    updateAggregrate()
}
  

