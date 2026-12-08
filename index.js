import express from 'express';

import todoRoute from './routes/todo.route.js';

const app=express();


app.use(express.json());

app.use("/api/todos", todoRoute); 

app.get('/', (req, res) => {
  res.send('Welcome to the Todo API');
});


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});