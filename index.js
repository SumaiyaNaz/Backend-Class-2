//Node js

// ES5 way to import things
const server = require("http");
const url = require('url')

//http --> hyper text transfer protocol
//http is protocol when frontend connect with backend it follow some protocols to check only authenticated person can see the website
//http is security level it has security protocols
//http has some methods like get , post , etc
//key aspects of http are :
//1.Request --> when user want something
//2.Respose --> when website react after authentication
//Respnse apny sath status code bhi return karta hy e.g 400 success , 404 not found , etc
//http yaha object base kam kary ga

//Creating server
const ser = server.createServer((req, res) => {
  //ye code tab run hoga jab frontend sy ge request ay gi , ya frontend sy page lod hoga
  //res.write(console.log("Hi"));
  console.log("req.url --->", req.url);
  if (req.url == "/") {
    res.write("Hello from home");
    res.end()
  } else {
    res.write("Sorry not found");
    res.end()
  }
});
//ser variable name hy or server mein http ky tamam packages hein
//createServer takes a call back function having two parameters request and response

ser.listen(8000, "127.0.0.1", (req,res) => {
  console.log("Server is running at port 8000");
});
//.listen means server run ho raha hy
//.listen function takes three things port number , host name , call back function with request and response parameters
