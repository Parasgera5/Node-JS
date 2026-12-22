import readline from 'readline'
const read = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
const todos = [];

const handleInput = (option) => {
    if(option === "1"){
        read.question("Enter the task: ", (task) => {
            todos.push(task);
            console.log("Task added: ", task);
            showMenu()
        })
    }
    else if(option === "2"){
        console.log("\nYour todos list: ")
        todos.forEach((task, index) => {
            console.log(`${index+1}. ${task}`);
        });
        console.log("\n")
        showMenu();
    }
    else if(option === "3"){
        console.log("Good Bye")
        read.close()
    }
    else{
        console.log("Invalid Option")
        showMenu()
    }
}

const showMenu = () => {
    console.log("1. Add a Task")
    console.log("2. View a Task")
    console.log("3. Exit")

    read.question("Choose an option: ", handleInput);
}

showMenu();