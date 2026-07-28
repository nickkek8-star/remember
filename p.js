let tasks =[];
function addtask(){
    let task =
    document.getElementById("task").value;
    tasks.push(task);
    showtask();
    document.getElementById("task").value="";

}
function showtask(){
    let text = "";
    for(let i=0;i<tasks.length;i++)
    {
        text +=`
         <p>
        ${tasks[i]}
      
        <button onclick="deletetask(${i})">Delete</button>
       </p>`;
    }
    document.getElementById("result").innerHTML=text;
}
function deletetask(index){
    tasks.splice(index,1);
    showtask();
}