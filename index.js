const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride =require("method-override");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended: true}));              //create new chat se aye hue data ko parse karta hai
app.use(methodOverride("_method"));

main()
  .then(() =>{
    console.log("connection successful")
  })
  .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

//INDEX ROUTE
app.get("/chats", async(req, res)=>{
  const chats= await Chat.find();
  console.log(chats);
  // res.send("working");
  res.render("index.ejs", {chats});
})

//New route
app.get("/chats/new", (req, res) =>{
  res.render("new.ejs");
})

//create route
app.post("/chats", (req, res) =>{
  let {from, to, msg} = req.body;  //data parse karenge
  let newChat= new Chat({
    from : from,
    to : to,
    msg: msg,
    created_at : new Date()
  })
  // console.log(newChat);
  res.send("working");
  newChat.save().then(res =>{console.log("chat was saved")}).catch(err=>{console.log(err)});
  res.redirect("/chats");
})

//EDIT Route
app.get("/chats/:id/edit", async (req, res)=>{
  let {id} =  req.params;
  let chat = await Chat.findById(id);
  res.render("edit.ejs", {chat});
})

//UPDATE Route
app.put("/chats/:id",  async (req, res) =>{
  let {id} =  req.params;
  let {msg: newMsg} = req.body;
  console.log(newMsg);

  let updatedChat = await Chat.findByIdAndUpdate(id, {msg: newMsg}, {runValidators: true, new: true});
  console.log(updatedChat);
  res.redirect("/chats");
})

//Destroy Route
app.delete("/chats/:id", async (req, res)=>{
  let {id} =  req.params;
  let deletedChat = await Chat.findByIdAndDelete(id);
  console.log(deletedChat);
  res.redirect("/chats");
  
})

let chat1 = new Chat({
    from: "neha",
    to: "priya",
    msg:"send me your notes",
    created_at: new Date(),
})

// chat1.save().then((res)=>{
//   console.log(res);
// });

app.get("/", (req, res)=>{
  res.send("root is working")
});

app.listen(8080, () =>{
  console.log("server is listening on port 8080");
});

