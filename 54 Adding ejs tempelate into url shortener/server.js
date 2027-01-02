import express, { urlencoded } from 'express';
import path from 'path';
import {shortenedRoutes} from './routes/short.route.js';

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(import.meta.dirname, 'views'));

app.use(express.static(path.join(import.meta.dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.use(shortenedRoutes);

app.listen(3000, () => {
    console.log(`Server is listening to port: 3000`);
})