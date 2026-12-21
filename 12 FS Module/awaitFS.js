const fs = require('fs');
const { write } = require('fs');
const path = require('path');
const fileName = 'asyncAwait.txt';
const filePath = path.join(__dirname, fileName);

// const readFolder = async () => {
//     try {
//         const data = await fs.promises.readdir(__dirname);
//         console.log('Data read from directory:', data);
//     }
//     catch (err) {
//         console.log('Error reading directory:', err);
//     }
// }
// readFolder()

async function writeFile(fileName) {
    try {
        const res = await fs.promises.writeFile(fileName, 'This is an async/await file', 'utf-8');
        console.log('File written successfully');
        const data = await fs.promises.readFile(fileName, 'utf-8');
        console.log('File readed` successfully:', data);
    } catch (error) {
        console.error('Error writing file:', error);
    }
}

writeFile(fileName);

const readFile = async (fileName) => {
    try {
        const data = await fs.promises.readFile(fileName, 'utf-8');
        console.log('Data read from file:', data);
    }
    catch (err) {
        console.error('Error reading file:', err);
    }
}
readFile(fileName);

const appendFile = async (fileName) => {
    try {
        await fs.promises.appendFile(fileName, 'This is an appended line', 'utf-8');
        console.log('Data appended to file successfully');
        const data = await fs.promises.readFile(fileName, 'utf-8');
        console.log('Data read from file after append:', data);
    }
    catch (err) {
        console.error('Error appending to file:', err);
    }
}
appendFile(fileName);

const renameFile = async (oldFileName, newFileName) => {
    try {
        await fs.promises.rename(oldFileName, newFileName);
        console.log(`File renamed to ${newFileName} successfully`);
    }
    catch (err) {
        console.error('Error renaming file:', err);
    }
}
renameFile(fileName, 'renamedAsyncAwait.txt');

const deleteFile = async (fileName) => {
    try {
        await fs.promises.unlink(fileName);
        console.log('File deleted successfully');
    }
    catch (err) {
        console.error('Error deleting file:', err);
    }
}