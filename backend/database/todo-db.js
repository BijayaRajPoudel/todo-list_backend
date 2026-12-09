import mysql from 'mysql2';

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "875759865Cc$",
    database: "todo_db",
});

db.connect((err)=>{
    if(err){
        console.log("Error while connecting to database", err);
        
    }else{
        console.log("Database connected successfully");
        
    }
})


export default db;