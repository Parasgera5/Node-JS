import express from 'express';
import path from 'path';

const app = express();

app.use(express.static(path.join(import.meta.dirname, 'public')));
app.use(express.urlencoded({extended: true})) // to take the form data from req.body, extended true parses nested object easily
// app.use((req, res) => {
//     return res.status(404).send(`<h1>page not found</h1>`);
// })
app.use((req, res) => {
    return res.status(404).sendFile(path.join(import.meta.dirname, 'views', '404.html'));
})

app.get("/", (req, res) => {
    res.send("Listening to port 3000");
})
app.post("/contact", (req, res) => {
    console.log(req.body);
    res.redirect("/");
})

app.listen(3000, () => {
    console.log(`server is listening to port 3000`);
})