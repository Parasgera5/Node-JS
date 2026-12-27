import express from "express";
import path from "node:path";
const app = express();

// app.get("/", (req, res) => {
//     res.status(200).send("Hello Hye Bye Bye")
// })

app.use(express.static(path.join(import.meta.dirname, "public")));
// app.use(express.static(path.join(import.meta.dirname, "public"), { index: false })); // will not serve index.html file


// app.get("/", (req, res) => {
//     // console.log(__dirname)
//     // console.log(__filename)

//     // console.log(import.meta.__dirname)

//     // console.log(import.meta.dirname)
//     // console.log(import.meta.url)
//     // const filename = console.log(import.meta.filename)

//     // const filename = new URL(import.meta.url).pathname
//     // console.log(filename)



//     const homePagePath = path.join(import.meta.dirname  , "public", "index.html");
//     const stylePath = path.join(import.meta.dirname  , "public", "style.css");

//     // res.send("Hi");
//     res.sendFile(homePagePath)
//     res.sendFile(stylePath)

// })

app.listen(3000, () => {
    console.log(`server is running on https://localhost:3000`);
})