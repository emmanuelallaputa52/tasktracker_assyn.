const mysql = require("mysql2");
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'task_db'
});

connection.connect((err) =>{
    if(err){
        console.log("connection faild: ", err )
        return;
    }

    console.log("connection successful");
});

module.exports = connection;