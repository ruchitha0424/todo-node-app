const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

let tasks = [];

// Homepage route
app.get("/", function(req,res){
  res.sendFile(__dirname + "/index.html");
});

// Add task route
app.post("/add", function(req,res){

let task = req.body.task;

tasks.push(task);

let list = "<h2>TODO LIST</h2>";

tasks.forEach((t,i)=>{
list += (i+1) + ". " + t + "<br>";
});

list += '<br><a href="/">Add More Tasks</a>';

res.send(list);

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, function(){
console.log("Server running on port " + PORT);
});