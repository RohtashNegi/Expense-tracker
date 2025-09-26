const express = require('express');
const app = express()

const port = 3500 

app.get('/', (req, resp) => {
    resp.send("Creating node application on Expense Tracker")
})


app.listen(port, () => {
  console.log(`Server running at ${port}`);
});