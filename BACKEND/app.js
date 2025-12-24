const express = require("express")
const cors = require('cors');
const app = express()
const PORT = process.env.PORT || 5000
require("dotenv").config();
const ConnectToDatabase = require("./db/connect")
app.use(cors());
app.use(express.json());
const Course_Router = require("./routes/course")
const Auth_Router = require("./routes/auth")


app.get("/", (req, res) =>
{
    res.send("Hi I am Rushikesh Biradar")
})


app.use("/api/courses", Course_Router);
app.use("/api/auth", Auth_Router);

const start =async () =>
{
    try {
        const MONGO_URL = process.env.MONGODB_URL || 'mongodb://127.0.0.1:27017/courseconnect';
        console.log('Using MongoDB URL:', MONGO_URL);
        ConnectToDatabase(MONGO_URL);
        app.listen(PORT, () =>
        {
            console.log(`Server is Started on PORT ${PORT}`)
        })
        
    } catch (error) {
        console.log(error)
    }
}

start()