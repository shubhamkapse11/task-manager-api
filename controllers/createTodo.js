const Todo = require('../models/Todo')
const mongoose = require('mongoose');

const isValidTodoId = (id) => mongoose.Types.ObjectId.isValid(id);

const sendError = (res, error) => {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
        return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: error.message });
};

const createTodo = async (req, res) => {
    try {
        const { name, description } = req.body; 
        const todo = await Todo.create({ name, description });
        res.status(201).json({
            message: 'Todo created successfully',
            todo
        });
    } catch (error) {
        sendError(res, error);
    }
};

const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find();
        res.status(200).json({
            message: 'Todos fetched successfully',
            todos
        });
    } catch (error) {
        sendError(res, error);
    }
};

const getTodoById = async (req, res) => {
    try {
        if (!isValidTodoId(req.params.id)) {
            return res.status(400).json({ message: 'Invalid todo ID' });
        }

        const todo = await Todo.findById(req.params.id);
        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        res.status(200).json({
            message: 'Todo fetched successfully',
            todo
        });
    } catch (error) {
        sendError(res, error);
    }
};

const updateTodo = async (req, res) => {
    try {
        if (!isValidTodoId(req.params.id)) {
            return res.status(400).json({ message: 'Invalid todo ID' });
        }

        const isPut = req.method === 'PUT';
        if (isPut && (!Object.prototype.hasOwnProperty.call(req.body, 'name')
            || !Object.prototype.hasOwnProperty.call(req.body, 'description'))) {
            return res.status(400).json({ message: 'PUT requires name and description' });
        }

        const updates = {};
        if (Object.prototype.hasOwnProperty.call(req.body, 'name')) {
            updates.name = req.body.name;
        }
        if (Object.prototype.hasOwnProperty.call(req.body, 'description')) {
            updates.description = req.body.description;
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ message: 'Provide name or description to update' });
        }
        updates.updatedAt = Date.now();

        const todo = await Todo.findByIdAndUpdate(
            req.params.id,
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        res.status(200).json({
            message: 'Todo updated successfully',
            todo
        });
    } catch (error) {
        sendError(res, error);
    }
};

const deleteTodo = async (req, res) => {
    try {
        if (!isValidTodoId(req.params.id)) {
            return res.status(400).json({ message: 'Invalid todo ID' });
        }

        const todo = await Todo.findByIdAndDelete(req.params.id);
        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        res.status(200).json({
            message: 'Todo deleted successfully',
            todo
        });
    } catch (error) {
        sendError(res, error);
    }
};

module.exports = {
    createTodo,
    getTodos,
    getTodoById,
    updateTodo,
    deleteTodo
};

