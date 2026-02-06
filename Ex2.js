var Tasks = /** @class */ (function () {
    function Tasks() {
        this.myTasks = [];
    }
    Tasks.prototype.addTask = function (task) {
        this.myTasks.push(task); // pushes the array
        console.log("String has been inserted to the my Tasks Array");
        return this.myTasks.length;
    };
    //Method lops through the array to check if a certain string is in it
    Tasks.prototype.listAllTasks = function () {
        for (var i = 0; i < this.myTasks.length; i++) {
            console.log("Task: " + this.myTasks[i] + " is in my Tasks list.");
        }
    };
    //DeleteTasks checks to see if a string is in array and removes if it is
    Tasks.prototype.deleteTasks = function (task) {
        var index = this.myTasks.indexOf(task);
        if (index === -1) {
            console.log(task + " is not in my Tasks list.");
        }
        else {
            this.myTasks.splice(index, 1);
            console.log(task + " has been removed from my Tasks list");
        }
        return this.myTasks.length;
    };
    return Tasks;
}());
//Calling all the methods
var myToDo = new Tasks();
myToDo.addTask("Sleep");
myToDo.addTask("Wake Up");
myToDo.listAllTasks();
myToDo.deleteTasks("Sleep");
