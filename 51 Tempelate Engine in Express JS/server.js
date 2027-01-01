import express from 'express';
import {reportRouter} from './routes/report.route.js';
import path from 'path';

const app = express();

app.use(reportRouter);

// app.set('view engine', 'pug');
// app.set('view engine', 'handlebars');

app.set('view engine', 'ejs');
// app.set('views', '/views');
app.set('views', path.join(import.meta.dirname, 'views'));

// app.get("/", (req, res) => {
//     res.status(200).send(`<h1>Working</h1>`);
// })

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})