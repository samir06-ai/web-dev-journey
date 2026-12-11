
let inputtype = document.querySelector("#inputtype");
let addTaskButton = document.querySelector("#addTaskButton");
let taskList = document.querySelector("#taskList");
 
 let result=document.querySelector("#result");
let store=[];
addTaskButton.addEventListener("click", function() {
store.push(inputtype.value);
result.innerHTML=store.join("<br>");
console.log(store);
inputtype.value="";


   
    

});
