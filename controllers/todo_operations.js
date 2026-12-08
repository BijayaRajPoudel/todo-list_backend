import db from '../database/todo-db.js';


// CREATE TODO
export const createTodo = (req, res) => {
    try {
        const { task } = req.body;

        const q = `INSERT INTO todos (task) VALUES (?)`;

        db.query(q, [task], (err, result) => {
            if (err) {
                return res.send({
                    message: "Error while creating todo",
                    error: err
                });
            }

            return res.send({
                message: "Todo created successfully",
                data: result
            });
        });

    } catch (err) {
        console.log(err);
    }
};


// GET ALL TODOS
export const getAllTodos = (req, res) => {
    try {
        const q = `SELECT * FROM todos`;

        db.query(q, (err, result) => {
            if (err) {
                return res.send({
                    message: "Error while fetching todos",
                    error: err
                });
            }

            return res.send({
                data: result
            });
        });

    } catch (err) {
        console.log(err);
    }
};


// GET SINGLE TODO
export const getSingleTodo = (req, res) => {
    try {
        const { id } = req.params;

        const q = `SELECT * FROM todos WHERE id = ?`;

        db.query(q, [id], (err, result) => {
            if (err) {
                return res.send({
                    message: "Error while fetching todo",
                    error: err
                });
            }

            return res.send({
                data: result
            });
        });

    } catch (err) {
        console.log(err);
    }
};


// DELETE TODO
export const deleteTodo = (req, res) => {
    try {
        const { id } = req.params;

        const q = `DELETE FROM todos WHERE id = ?`;

        db.query(q, [id], (err, result) => {
            if (err) {
                return res.send({
                    message: "Error while deleting todo",
                    error: err
                });
            }

            return res.send({
                message: "Todo deleted successfully",
                data: result
            });
        });

    } catch (err) {
        console.log(err);
    }
};


// UPDATE TODO
export const updateTodo = (req, res) => {
    try {
        const { id } = req.params;
        const { task, completed } = req.body;

        const q = `UPDATE todos SET task = ?, completed = ? WHERE id = ?`;

        db.query(q, [task, completed, id], (err, result) => {
            if (err) {
                return res.send({
                    message: "Error while updating todo",
                    error: err
                });
            }

            return res.send({
                message: "Todo updated successfully",
                data: result
            });
        });

    } catch (err) {
        console.log(err);
    }
};