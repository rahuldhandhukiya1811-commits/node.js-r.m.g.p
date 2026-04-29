const express = require("express");
const app = express();
const port = 3006;

app.get("/", (req, res) => {
  res.status(202).json({ message: "Hello World!" });
});

app.get("/hello", (req, res) => {
  console.log(req.query.name);
  console.log(req.query.surname);
  console.log(req.query.age);

  res.status(202).json({

                        message: "Hello World how are you?", 
                        data:req.query
                      });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
