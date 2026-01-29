import express from 'express';
import { json, urlencoded } from 'body-parser';
import { uploadRouter } from './routes/upload';
import { scanRouter } from './routes/scan';

// Create a new express application instance
const app: express.Application = express();

// The port the express app will listen on
const port: number = Number(process.env.PORT) || 3000;

// use body parser middleware to decode json parameters
app.use(json());
app.use(urlencoded({ extended: true }));

// Define our routes
app.use('/upload', uploadRouter);
app.use('/scan', scanRouter);

export default app;