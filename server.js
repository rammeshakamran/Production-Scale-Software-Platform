const express = require('express');
const mongoose = require('mongoose');
const cors = express ? require('cors') : null;

const app = express();
app.use(express.json());
if (cors) app.use(cors());


mongoose.connect('mongodb://localhost:27017/enterprise_db')
.then(() => console.log("Transaction DB connected successfully!"))
.catch(err => console.log("DB Error: ", err));

app.get('/api/transaction-test', (req, res) => {
  res.json({ message: "Transaction Service is working perfectly!" });
});

app.listen(5002, () => {
  console.log("Transaction Service is running on port 5002");
});