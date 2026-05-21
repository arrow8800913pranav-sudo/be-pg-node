const express = require("express");
const data = require("./MOCK_DATA.json");
const fs = require("fs");

const app = express();
const port = 8000;

app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  fs.appendFile(
    "./log.txt",
    `${Date.now()}: ${req.method}, ${req.path}\n`,
    (err, data) => {
      next();
    },
  );
});

app
  .route("/users")
  .get((req, res) => {
    return res.json(data);
  })
  .post((req, res) => {
    const body = req.body;
    data.push({ ...body, id: data.length + 1 });
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(data), (err, rec) => {
      return res.json({ status: "User added in the data", id: data.length });
    });
  });

app
  .route("/users/:id")
  //To get users using id
  .get((req, res) => {
    const id = Number(req.params.id);
    return res.json(data.find((user) => (user.id = id)));
  });
// //update user with id
// .put((req, res) => {})
// //Deletes user
// .delete((req, res)=>{})

app.listen(port, () => console.log(`Server started at port: ${port}`));
