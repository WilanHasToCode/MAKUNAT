//Dependencies
const express = require ("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

//Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

//account examples for testing purposes
const users = [
    { username: "Max", password: "abcdefg1041"},
    { username: "Meow", password: "meowmeow24b"}
]

//login
app.post("/login", (req, res) => {const{username, password} = req.body;})
const user =  users.find(u => u.username === username && u.password === password);
if (user) { 
    res.json({ success: true});
} else { res.json({ success: false});
}

app.get("*", (req, res) => {res.sendFile(path.join(__dirname, "public", "index.html"));

});

//server
app.listen(PORT, () => {
    console.log('Server running at https://localhost:${PORT}')

})





