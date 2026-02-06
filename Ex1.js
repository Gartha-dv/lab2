var myTasks = []; // Declaration of the myTask array
function addTask(task) {
    myTasks.push(task); // pushes the array
    console.log("String has been inserted to the my Tasks Array"); // prints that the string has been added to the array
    var num = task.length; // variable to calculate the length of the string
    console.log(num); // prints to the console the length of the string passed to the array
}
;
function listAllTasks() {
    for (var i = 0; i < myTasks.length; i++) {
        console.log("Task: " + myTasks[i] + " is in my Tasks list.");
    }
}
function deleteTask(task) {
    var index = myTasks.indexOf(task);
    if (index === -1) {
        console.log(task + " is not in my Tasks list.");
    }
    else {
        myTasks.splice(index, 1);
        console.log(task + " has been removed from my Tasks list");
    }
    return myTasks.length;
}
addTask("Eat");
addTask("Dog");
listAllTasks();
deleteTask("Stuff");
deleteTask("Eat");
