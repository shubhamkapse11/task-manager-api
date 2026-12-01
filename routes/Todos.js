const express = require('express');
const {createTodo} = require('../controllers/createTodo');
const router = express.Router();

router.post('/createtodo', createTodo);

module.exports = router;