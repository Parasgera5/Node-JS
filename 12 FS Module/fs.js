// fs module - sync + async
const fs = require('fs');
const path = require('path');

fs.writeFileSync('hello.txt', 'Hello World!'); // to write a file synchronously. It is used to write data to a file in a synchronous manner. The first argument is the name of the file, and the second argument is the data to be written to the file. If the file does not exist, it will be created. If it already exists, its contents will be overwritten.
fs.writeFileSync('hello.txt', 'Hello World!', 'ascii');

// utf-8 - 8 bit unicode transformation format, encodes characters from nearly all written languages, symbols and emojis.

fs.readFileSync('hello.txt', 'utf-8'); // to read a file synchronously. It is used to read data from a file in a synchronous manner. The first argument is the name of the file, and the second argument is the encoding format. If the file does not exist, an error will be thrown.

console.log(fs.readFileSync('hello.txt', 'utf-8'));
console.log(fs.readFileSync('hello.txt').toString());
console.log(fs.readFileSync('hello.txt').toString('latin1'));

fs.appendFileSync('hello.txt', 'Hello World!'); // to append data to a file synchronously. It is used to append data to a file in a synchronous manner. The first argument is the name of the file, and the second argument is the data to be appended to the file. If the file does not exist, it will be created.

fs.unlinkSync('hello.txt'); // to delete a file synchronously. It is used to delete a file in a synchronous manner. The first argument is the name of the file. If the file does not exist, an error will be thrown.

const fileName = 'index.txt';
const filePath = path.join(__dirname, fileName); // to get the absolute path of a file. It is used to join the directory name and the file name to create an absolute path. The __dirname variable represents the directory name of the current module.
console.log(filePath);

const appendFile = () => {
    fs.appendFileSync(
        filePath,
        "this is a new line added to the file",
        'utf-8',
        (err) => {
            if (err) {
                console.error('Error appending to file:', err);
            } else {
                console.log(`Data appended to ${filePath} successfully.`);
            }
        }
    )
};
console.log(appendFile())

fs.renameSync('index.txt', 'newIndex.txt'); // to rename a file synchronously. It is used to rename a file in a synchronous manner. The first argument is the old name of the file, and the second argument is the new name of the file. If the file does not exist, an error will be thrown.

const createFile = () => {
    fs.writeFile('asyncFile.txt', 'This is an async file', 'utf-8', (err) =>{
        if(err){
            console.log('Error creating file:', err);
        }
        else{
            console.log('File - asyncFile.txt created successfully');
        }
    })
}
createFile()


const writeFile = (fileName, data) => {
    fs.writeFile(fileName, data, (err) => {
        if (err) {
            console.error('Error writing file:', err);
        } else {
            console.log(`File ${fileName} written successfully.`);
        }
    });
}
writeFile('asyncFile.txt', "Hello hye bye bye")
console.log(writeFile);

const readFile = () => {
    fs.readFile('asyncFile.txt', 'utf-8', (err, data) => {
        if (err) {
            console.error('Error reading file:', err);
        } else {
            console.log(`Data read from asyncFile.txt: ${data}`);
        }
    });
}
readFile()

const appendFileAsync = () => {
    fs.appendFile('asyncFile.txt', 'This is an appended line', 'utf-8', (err) => {
        if (err) {
            console.error('Error appending to file:', err);
        } else {
            console.log('Data appended to asyncFile.txt successfully.');
        }
    });
}
appendFileAsync()
readFile()

const renameFile = () => {
    fs.rename('asyncFile.txt', 'renamedAsyncFile.txt', (err) => {
        if (err) {
            console.error('Error renaming file:', err);
        } else {
            console.log('File renamed to renamedAsyncFile.txt successfully.');
        }
    });
}
renameFile()

const deleteFile = () => {
    fs.unlink('renamedAsyncFile.txt', (err) => {
        if (err) {
            console.error('Error deleting file:', err);
        } else {
            console.log('File renamedAsyncFile.txt deleted successfully.');
        }
    });
}
deleteFile()

const unlinkFile = () => {
    fs.unlink('asyncFile.txt', (err) => {
        if (err) {
            console.error('Error deleting file:', err);
        } else {
            console.log('File asyncFile.txt deleted successfully.');
        }
    });
}
unlinkFile()