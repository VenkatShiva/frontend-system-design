import express from "express";
import bodyParser from "body-parser";

import client from "./client.js";

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

//

app.get("/", (req, res) => {
  console.log("---GET---");
  client.getAll(null, (err, data) => {
    console.log("---data---", data);
    res.send(data.customers);
  });
});

app.post("/create", (req, res) => {
  const body = req.body;
  const newCustomer = {
    name: body.name,
    age: body.age,
    address: body.address,
  };
  client.insert(newCustomer, (err, data) => {
    if (err) throw err;
    console.log("Customer created successfully", data);
    res.send({ message: "Customer created successfully" });
  });
});

app.post("/update", (req, res) => {
  const body = req.body;
  const updateCustomer = {
    id: body.id,
    name: body.name,
    age: body.age,
    address: body.address,
  };
  client.update(updateCustomer, (err, data) => {
    if (err) throw err;
    console.log("Customer updated successfully", data);
    res.send({ message: "Customer updated successfully" });
  });
});

app.post("/delete", (req, res) => {
  const id = req.body.id;
  client.remove({ id }, (err, _) => {
    if (err) throw err;
    console.log("Customer removed successfully");
    res.send({ message: "Customer removed successfully" });
  });
});

const PORT = process.env.PORT || 5100;

app.listen(PORT, () => {
  console.log(`Server running in port ${PORT}`);
});
