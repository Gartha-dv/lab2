let myTasks: Array<string> = []; // Declaration of the myTask array

function addTask(task: string):number // Function to pass strings to the myTask array
{

    myTasks.push(task); // pushes the array
    console.log("String has been inserted to the my Tasks Array"); // prints that the string has been added to the array
    return myTasks.length;
};


function listAllTasks(): void {
    for (let i = 0; i < myTasks.length; i++) {
        console.log("Task: " + myTasks[i] + " is in my Tasks list.");
    }

}

function deleteTask(task: string): number {
    let index: number = myTasks.indexOf(task);

    if (index === -1) {
        console.log(task + " is not in my Tasks list.")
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

