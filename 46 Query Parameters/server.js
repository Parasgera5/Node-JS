// pagination, filteration, sorting, searching, etc
import express from 'express';
const app = express();
app.get("/", (req, res) => {
    res.send("Hi");
})
app.get("/blogs", (req, res) => {
    console.log("Blogs")
    res.send(`This is the blogs page`);
})
app.get("/blogs/:title", (req, res) => {
    console.log(req.params)
    res.send(`These are the blogs on: ${req.params.title}`);
})
app.get("/blogs/:title/articles/:slug", (req, res) => {
    console.log(req.params)
    const formatedSlug = req.params.slug.replace(/-/g, " ");
    res.send(`This the article on ${req.params.slug}`);
})
// http://localhost:3000/product?search=mern&limit=10
app.get("/product", (req, res) => {
    console.log(req.query);
    res.send(`
        <h1>Product Page</h1>
        <h1>User Searched for <u>${req.query.search}</u></h1>
        <h1>Page Limit: <u>${req.query.limit}</u></h1>
    `);
})
app.listen(3000, () => {
    console.log(`Server is running on http://localhost:3000`);
})