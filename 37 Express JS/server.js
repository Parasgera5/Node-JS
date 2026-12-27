import express from "express";
const app = express();
app.get("/", (req, res) => {
    // res.send(200, "Hello World");
    res.status(200).send("<h1>Hello World</h1>");
})
app.get("/contact", (req, res) => {
    res.send(
`<h1>Contact Form</h1>
<form action="">
    <Lable>Enter Name</Lable>
    <input type="text" />

    <Lable>Enter Age</Lable>
    <input type="number" />

    <Lable>Enter email</Lable>
    <input type="email" />

    <button type="submit">Submit</button>
</form>`
    )
})
app.listen(3000, (req, res) => {
    console.log(`The server is running on port 3000`);
})