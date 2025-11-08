const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
  .then(() =>{
    console.log("connection successful")
  })
  .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allchats = [
  {
    from: "rahul",
    to: "priyanshu",
    msg:"send me your notes",
    created_at: new Date(),
  },
  {
    from: "neha",
    to: "priya",
    msg:"send me your notes",
    created_at: new Date(),
  },
  {
    from: "naman",
    to: "prateek",
    msg:"send me your notes",
    created_at: new Date(),
  },
  {
    from: "sanam",
    to: "payal",
    msg:"send me your notes",
    created_at: new Date(),
  },
];

Chat.insertMany(allchats);
