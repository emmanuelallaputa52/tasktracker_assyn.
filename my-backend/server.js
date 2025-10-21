const express = require("express");
const cors = require("cors");
const app = express();
const taskRoutes = require("./routes/task");

app.use(cors());
app.use(express.json());

app.get("/", (req, res)=> {
    res.send("Welcome to student management API ")
});

app.use("/api/tasks", taskRoutes);


app.listen(5000, ()=>{
    console.log("Server listenin to port: 5000");
});