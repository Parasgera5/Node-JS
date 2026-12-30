import express from 'express';
import path from 'path';

const app = express();

app.use(express.static(path.join(import.meta.dirname, 'public')));
app.use(express.urlencoded({extended: true})) // to take the form data from req.body, extended true parses nested object easily

// app.get('/about', (req, res) => {
//     res.sendFile(path.join(__dirname, 'public', 'about.html'));
// });
app.get("/", (req, res) => {
    res.send("Listening to port 3000");
})
// app.get("/contact", (req, res) => {
//     console.log(req.query);
//     res.redirect("/");
// }) // will show the data in url - not safe
app.post("/contact", (req, res) => {
    console.log(req.body);
    res.redirect("/");
})

app.listen(3000, () => {
    console.log(`server is listening to port 3000`);
})