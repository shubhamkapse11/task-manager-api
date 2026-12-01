const Todo = require('../models/Todo')

// handler 

const createTodo = async (req, res) => {
    try {
        const { name, description } = req.body; 
        const todo = await Todo.create({ name, description });
        res.status(201).json({
            message: 'Todo created successfully',
            todo
        });
    } catch (error) {
        res.status(400).json({ message: error.message         });
    }
};

// Method	Purpose
// Model.create()	             Create and insert document
// Model.insertMany()    	     Insert multiple documents
// Model.find()	                 Get all matching documents
// Model.findById()      	     Find document by ID
// Model.findOne()      	     Find one matching document
// Model.findByIdAndUpdate()	 Update by ID
// Model.findByIdAndDelete()	 Delete by ID
// Model.countDocuments()	     Count matching documents


module.exports = { createTodo };