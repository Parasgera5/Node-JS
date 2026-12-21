const fs = require('fs');
const path = require('path')
const fileName = 'promisesOutput.txt';
const filePath = path.join(__dirname, fileName)

const file = __dirname;

// promises -> .then(), .catch(), .finally()


// fs.promises
//    // .readdir(fileName)
//     .readdir(file)
//     .then((data) => {
//         console.log(data)
//     })
//     .catch((err) => {
//         console.error('Error reading directory:', err);
//     })
//     .finally()

// fs.promises.writeFile(path, data, options).then().catch().finally()
fs.promises.writeFile(filePath, 'promises data', 'utf-8')
    .then(() => {console.log('File created successfully')})
    .catch((err) => console.log(err))
    .finally(() => console.log('Write operation completed'))


fs.promises.readFile(filePath, 'utf-8')
    .then((data) => {
        console.log('Data read from file:', data)
    })
    .catch((err) => {
        console.log(err);
    })
    .finally(() => console.log('Read operation completed')) 

fs.promises.appendFile(filePath, 'This is appended data', 'utf-8')
    .then(() => {
        console.log('Data appended to file successfully')
    })
    .catch((err) => {
        console.log(err);
    })
    .finally(() => console.log('Append operation completed'))

    fs.promises.readFile(filePath, 'utf-8')
    .then((data) => {
        console.log('Data read from file:', data)
    })
    .catch((err) => {
        console.log(err);
    })
    .finally(() => console.log('Read operation completed')) 

fs.promises.unlink(filePath).then(() => {
    console.log('File deleted successfully')
}).catch((err) => {
    console.log(err);
}).finally(() => console.log('Delete operation completed'))



// const fs = require('fs/promises')
// fs.writeFile
// now you can without using .promises, call the functions and the .then, .catch, .finally


