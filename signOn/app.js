const express = require("express");
const morgan = require("morgan");
const cors = require('cors');
const userRouter = require('./routes/user/userRouter');
const app = express();


app.use(express.json());
app.use(morgan('dev'));
app.use(cors()); //necessary for communication with the frontend
app.use('/api/users', userRouter);


//app.listen(PORT, () => console.log("Server running on port " + PORT));
module.exports = app;