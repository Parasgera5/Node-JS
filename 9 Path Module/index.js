const path = require("path");
// console.log(__dirname)
// console.log(__filename)

const filePath = path.join(__dirname, "test", "hello.txt");
console.log(filePath)

const filePath2 = path.join("folder", "students", "hello.txt");
console.log(filePath2)

const parseData = path.parse(filePath2)
const resolvedPath = path.resolve(filePath2)
const extName = path.extname(filePath2)
const baseName = path.basename(filePath2)
const dirName = path.dirname(filePath2)
console.log({
    parseData,
    resolvedPath,
    extName,
    baseName,
    dirName,
    seperator: path.sep,
})
// output is not the json and reason for \\ instead of \ is only that when we console.log an object it runs json.stringify and that's why as in json \ is an esc character. it prints \\ instead of \ and it is not a json, it is json look alike.
// {
//     parseData: {
//       root: '',
//       dir: 'folder\\students',
//       base: 'hello.txt',
//       ext: '.txt',
//       name: 'hello'
//     },
//     resolvedPath: 'D:\\Paras\\All Subjects\\Node JS Thapa\\9 Path Module\\folder\\students\\hello.txt',
//     extName: '.txt',
//     baseName: 'hello.txt',
//     dirName: 'folder\\students',
//     seperator: '\\'
//   }

