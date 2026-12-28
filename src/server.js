import express from 'express';
import connect from './config/index.js';

const app = express();

connect();

app.listen(3000, () => {
    console.log('Server running on port 3000');
});