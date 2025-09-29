const { MongoClient } = require("mongodb");
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);
const dbName = "Expense-Tracker";
const mongodb = require('mongodb');  // adding this to create instance of ID , for delete api method

const express = require("express");
const app = express();
app.use(express.json());
const port = 3500;

// creaed connection with db in seprate function
async function connection() {
  let result = await client.connect();
  let db = result.db(dbName);
  return db.collection("track");
}

//HTTPS GET REQUEST
// get data from mongodb
app.get("/", async (req, resp) => {
  let collName = await connection();
  const mongo = await collName.find().toArray();
  resp.send(mongo);
});

//  fetch data from postman
app.post("/", async (req, resp) => {
  // console.log(req.body);
  let data = await connection();
  let result = await data.insertOne(req.body);
  // console.log(result);
});

// updating existing data in database
app.put("/", async (req, resp) => {
  let data = await connection();
  let result = data.updateOne(
    { name: "tick" },
    {
      $set: req.body,
    }
  );
  
});


app.delete('/:id', async (req,resp) => {
 let data = await connection();
 let result = await data.deleteOne({_id: new mongodb.ObjectId(req.params.id)})
 console.log(result);
 
})


app.listen(port, () => {
  console.log(`Server running at ${port}`);
});
