//Express

const express = require("express");
const port = 8000;
const app = express(); //Epress ky methods ko app mein save kia hy ab hum har jagah app use karein gein

app.listen(port, (req, res) => {
  console.log(`Server is running at port number ${port}`);
});

//Creating API end point
//  /ky bad route name kuch bhi ho sakta hy lykin mostly route name page ky content ky according hota hy
app.get("/users", (req, res) => {
  res.send("Hello you are on the users page");
  //This helps in error detection and run when we do get request from frontend
  console.log("Error in get request of users ----->", req);
});
//http://localhost:8000/users  route to check api
//we can check this on chrome or postman with this http://localhost:8000/users as 800 is port number we set and /uers is route/nd point we created
//in chrome in network we can see in headers the request type and status code and also see the preview

//We can send response in json format also
app.get("/about", (req, res) => {
  res.json({
    status: 800,
    data: [
      {
        name: "Apple",
        type: "Fruit",
      },
      {
        name: "Milk",
        type: "Dairy product",
      },
      {
        messageText: "Success",
      },
    ],
  });
  //This helps in error detection and run when we do get request from frontend
  console.log("Error in get request of about ----->", req);
});
//http://localhost:8000/about  route to check api