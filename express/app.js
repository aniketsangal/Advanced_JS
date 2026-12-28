// import express from 'express'

// const app = express()
// console.log(app)

// // get(path,callback)

// app.get("/index",(req,res)=>{
//     res.sendFile("index.html",{root: '.'})
// })
// app.get("/home",(req,res)=>{
//     res.send("welcome from express")
// })
// const PORT = 3000
// app.listen(PORT,()=>{
//     console.log("server is running...")
// })

// // text , json , html

import express from 'express'
import fs from 'fs'

const app = express()
const bookData = fs.readFileSync("../data/books.json", "utf-8") 
// console.log(app)

app.get("/api/v1/books",(req,res)=>{
   app.get("/api/v1/books", (req, res) => {
  try {
    const books = JSON.parse(bookData);
    res.json({
      status: "success",
      length: books.length,
      data: {
        books: books
      }
    });
  } catch (error) {
    res.status(404).json({
      status: "not",
      message: "data not found"
    });
  }
});
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
const books = JSON.parse(bookData);
console.log(books.length);

})

app.listen(3000,()=>{
    console.log("server is running on http://127.0.0.1:3000")
})


// API 
// RESTFUL AND GRAPHQL

// get , fetch ,  put , delete