interface myInterface {     //Declaring the conract of the interface
    myTasks: Array<string>;    //Methods and variables required
    addTask(task: string): number
    listAllTasks(): void
    deleteTasks(task: string): number

}
class Tasks implements myInterface { //Class which follows the interface
    myTasks: Array<string> = [];

    addTask(task: string): number {
        this.myTasks.push(task); // pushes the array
        console.log("String has been inserted to the my Tasks Array");
        return this.myTasks.length
    }
    //Method lops through the array to check if a certain string is in it
    listAllTasks(): void {
        for (let i = 0; i < this.myTasks.length; i++) {
            console.log("Task: " + this.myTasks[i] + " is in my Tasks list.");
        }
    }

    //DeleteTasks checks to see if a string is in array and removes if it is
    deleteTasks(task: string): number {
        let index: number = this.myTasks.indexOf(task);

        if (index === -1) {
            console.log(task + " is not in my Tasks list.")
        }
        else {
            this.myTasks.splice(index, 1);
            console.log(task + " has been removed from my Tasks list");
        }
        return this.myTasks.length;
    }
}
//Calling all the methods
let myToDo = new Tasks();
myToDo.addTask("Sleep");
myToDo.addTask("Wake Up");
myToDo.listAllTasks();
myToDo.deleteTasks("Sleep");