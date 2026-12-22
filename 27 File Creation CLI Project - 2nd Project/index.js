
import readline from "readline";
import fs from "fs";
import path from "path";

let currentDirectory = process.cwd();

const read = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const getFilePath = (fileName) => {
    return path.resolve(currentDirectory, fileName);
};

const changeDirectory = (directory) => {
    const newPath = path.resolve(currentDirectory, directory);

    fs.stat(newPath, (err, stats) => {
        if (err) {
            console.log("Error:", err.message);
        } else if (!stats.isDirectory()) {
            console.log("This is not a directory!");
        } else {
            currentDirectory = newPath;
            console.log("Directory changed successfully!");
        }

        main();
    });
};

const showCurrentDirectory = () => {
    console.log("\nCurrent Directory:", currentDirectory);
    main();
};

const goBack = () => {
    const parentDirectory = path.dirname(currentDirectory);

    currentDirectory = parentDirectory;

    console.log("Moved to:", currentDirectory);
    main();
};

const createDirectory = (directoryName) => {
    const directoryPath = getFilePath(directoryName);

    fs.mkdir(directoryPath, { recursive: true }, (err) => {
        if (err) {
            console.log("Error creating directory:", err.message);
        } else {
            console.log("Directory created successfully!");
        }

        main();
    });
};

const showFiles = () => {
    fs.readdir(currentDirectory, { withFileTypes: true }, (err, entries) => {
        if (err) {
            console.log("Error displaying files:", err.message);
        } else {
            console.log("\n========== DIRECTORY CONTENTS ==========");

            if (entries.length === 0) {
                console.log("Directory is empty!");
            } else {
                entries.forEach((entry, index) => {
                    const type = entry.isDirectory() ? "📁" : "📄";
                    console.log(`${index + 1}. ${type} ${entry.name}`);
                });
            }
        }

        main();
    });
};

const createFile = (fileName) => {
    const filePath = getFilePath(fileName);

    fs.writeFile(filePath, "", { flag: "wx" }, (err) => {
        if (err) {
            console.log("Error creating file:", err.message);
        } else {
            console.log("File created successfully!");
        }

        main();
    });
};

const writeFile = (fileName) => {
    const filePath = getFilePath(fileName);

    read.question("Enter content: ", (content) => {
        fs.writeFile(filePath, content, "utf-8", (err) => {
            if (err) {
                console.log("Error writing file:", err.message);
            } else {
                console.log("Content written successfully!");
            }

            main();
        });
    });
};

const readFile = (fileName) => {
    const filePath = getFilePath(fileName);

    fs.readFile(filePath, "utf-8", (err, content) => {
        if (err) {
            console.log("Error reading file:", err.message);
        } else {
            console.log("\n========== FILE CONTENT ==========");
            console.log(content);
        }

        main();
    });
};

const appendFile = (fileName) => {
    const filePath = getFilePath(fileName);

    read.question("Enter content to append: ", (content) => {
        fs.appendFile(filePath, content, "utf-8", (err) => {
            if (err) {
                console.log("Error appending content:", err.message);
            } else {
                console.log("Content appended successfully!");
            }

            main();
        });
    });
};

const deleteFile = (fileName) => {
    const filePath = getFilePath(fileName);

    fs.unlink(filePath, (err) => {
        if (err) {
            console.log("Error deleting file:", err.message);
        } else {
            console.log("File deleted successfully!");
        }

        main();
    });
};

const searchFile = (fileName) => {
    fs.readdir(currentDirectory, { withFileTypes: true }, (err, entries) => {
        if (err) {
            console.log("Error:", err.message);
        } else {
            const found = entries.filter(
                entry => entry.name.toLowerCase().includes(fileName.toLowerCase())
            );

            if (found.length === 0) {
                console.log("No matching entries found!");
            } else {
                console.log("\nMatching entries:");

                found.forEach(entry => {
                    const type = entry.isDirectory() ? "📁" : "📄";
                    console.log(`${type} ${entry.name}`);
                });
            }
        }

        main();
    });
};

const handleInput = (option) => {
    if (option === "1") {
        read.question("Enter directory path: ", changeDirectory);
    }
    else if (option === "2") {
        showCurrentDirectory();
    }
    else if (option === "3") {
        goBack();
    }
    else if (option === "4") {
        read.question("Enter directory name: ", createDirectory);
    }
    else if (option === "5") {
        showFiles();
    }
    else if (option === "6") {
        read.question("Enter filename: ", createFile);
    }
    else if (option === "7") {
        read.question("Enter filename: ", writeFile);
    }
    else if (option === "8") {
        read.question("Enter filename: ", readFile);
    }
    else if (option === "9") {
        read.question("Enter filename: ", appendFile);
    }
    else if (option === "10") {
        read.question("Enter filename: ", deleteFile);
    }
    else if (option === "11") {
        read.question("Enter search keyword: ", searchFile);
    }
    else if (option === "12") {
        console.log("Okay, Bye!");
        read.close();
    }
    else {
        console.log("Invalid input! Please try again.");
        main();
    }
};

const main = () => {
    console.log("\n==================================");
    console.log("       NODE.JS FILE MANAGER");
    console.log("==================================");

    console.log(`📂 Location: ${currentDirectory}`);

    console.log("\n----- DIRECTORY OPERATIONS -----");
    console.log("1. Change Directory");
    console.log("2. Show Current Directory");
    console.log("3. Go to Parent Directory");
    console.log("4. Create Directory");
    console.log("5. Show Files and Directories");

    console.log("\n----- FILE OPERATIONS -----");
    console.log("6. Create File");
    console.log("7. Write File");
    console.log("8. Read File");
    console.log("9. Append File");
    console.log("10. Delete File");
    console.log("11. Search File");

    console.log("\n12. Exit");

    read.question("\nEnter your operation: ", handleInput);
};

main();
