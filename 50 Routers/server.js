import express, { urlencoded } from 'express';
import path from 'path';
import {shortenedRoutes} from './routes/short.routes.js';

const app = express();
app.use(express.static(path.join(import.meta.dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.use(shortenedRoutes);

app.listen(3000, () => {
    console.log(`Server is listening to port: 3000`);
})