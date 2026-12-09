import express from 'express';

import {createTodo,getAllTodos,getSingleTodo,deleteTodo,updateTodo} from '../controllers/todo_operations.js';
import { checkUser, isAdmin } from "../middleware/authMiddleware.js";
 

const router = express.Router();

router.post('/create', createTodo);

router.get('/all', checkUser,isAdmin, getAllTodos);

router.get('/:id', getSingleTodo);

router.delete('/:id', deleteTodo);

router.put('/:id', updateTodo);

export default router;