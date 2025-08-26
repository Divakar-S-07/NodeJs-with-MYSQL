

const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const mysql = require("mysql2");
// Middleware to parse JSON
app.use(bodyParser.json());

app.listen(6000,()=>{
    console.log("server connected")
});


// mysql
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "12345",
    database: "userdb"
})

db.connect(err => {
    if(err) {
        console.log("Connection Failed")
        return
    } else {
        console.log("Database Connected");
        
    }
})

app.get('/users', (req,res) => {
    db.query("SELECT * FROM users",(e,r) => {
        if(e) {
            console.log(e)
        } 
        res.json(r);
    })
})

app.get('/users/:id',(req,res) => {
    const {id} = req.params;
    db.query("SELECT * FROM users where id = ?",[id],(error,r) => {
        if(error){
            console.log(error);
        }

        if(r.length === 0){
            console.log("result not found");
        }
        res.json(r[0]);
    })
})
app.delete('/users/:id',(req,res) => {
    const {id} = req.params;
    db.query("DELETE FROM users where id = ?",[id],(error,r) => {
        if(error){
            console.log(error);
        }

        res.json("User deleted successfully")
        console.log("User deleted Successfully");
    })
})

app.post('/users', (req,res) => {
    const {name,email} = req.body;
    db.query("INSERT INTO users (name, email) values (?, ?)",[name,email],(e,r) => {
        if(e) {
            console.log(e)
        } 
        console.log(r.insertId);
        res.json({id: r.insertId,name, email});
    })
})