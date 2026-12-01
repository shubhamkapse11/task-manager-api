// npm init -y 
// npm i express || npm install express

const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const connectDb = require('./config/db');



const app = express();
app.use(bodyParser.json());
dotenv.config();

const connectServer = async () => {
        await connectDb();
        const PORT = process.env.PORT || 3000;  
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    }

connectServer();

const todosRoutes =  require('./routes/Todos');
app.use('/api/todos', todosRoutes);


// shubhamkapse1110_db_user  nBTwqSZHPqmAkD7s