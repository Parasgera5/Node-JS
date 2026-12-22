
import readline from "readline";
import fs from "fs";

const read = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const showFiles = () => {
    fs.readdir(".", (err, files) => {
        if (err) {
            console.log("Error displaying files:", err.message);
        } else {
            console.log("\n========== YOUR FILES ==========");

            if (files.length === 0) {
                console.log("No files found!");
            } else {
                files.forEach((file, index) => {
                    console.log(`${index + 1}. ${file}`);
                });
            }
        }

        main();
    });
};

const deleteFile = (fileName) => {
    fs.unlink(fileName, (err) => {
        if (err) {
            console.log("Error deleting file:", err.message);
        } else {
            console.log("File deleted successfully!");
        }
        main();
    });
};

const readFile = (fileName) => {
    fs.readFile(fileName, "utf-8", (err, content) => {
        if (err) {
            console.log("Error reading file:", err.message);
        } else {
            console.log("\nFile Content:", content);
        }
        main();
    });
};

const writeFile = (fileName) => {
    read.question("Enter content: ", (content) => {
        fs.writeFile(fileName, content, "utf-8", (err) => {
            if (err) {
                console.log("Error writing file:", err.message);
            } else {
                console.log("Content written successfully!");
            }
            main();
        });
    });
};

const createFile = (fileName) => {
    fs.writeFile(fileName, "", (err) => {
        if (err) {
            console.log("Error creating file:", err.message);
        } else {
            console.log("File created successfully!");
        }
        main();
    });
};

const handleInput = (option) => {
    if (option === "1") {
        read.question("Enter filename: ", createFile);
    }
    else if (option === "2") {
        read.question("Enter filename: ", writeFile);
    }
    else if (option === "3") {
        read.question("Enter filename: ", readFile);
    }
    else if (option === "4") {
        read.question("Enter filename: ", deleteFile);
    }
    else if (option === "5") {
        showFiles();
    }
    else if (option === "6") {
        console.log("Okay, Bye!");
        read.close();
    }
    else {
        console.log("Enter correct input!");
        main();
    }
};

const main = () => {
    console.log("\n========== FILE MANAGER ==========");
    console.log("1. Create a file");
    console.log("2. Write into a file");
    console.log("3. Read a file");
    console.log("4. Delete a file");
    console.log("5. Show all files");
    console.log("6. Exit");

    read.question("Enter your operation: ", handleInput);
};

main();
