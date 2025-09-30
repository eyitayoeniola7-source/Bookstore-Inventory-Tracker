const express = require("express")
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

mongoose
  .connect(
    "mongodb+srv://eyitayoeniola7_db_user:PQaBO8ZyZQ1YTGCg@cluster0.vwelsld.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => 
    console.log("mongodb connected")
  )
  .catch(err => console.error("Mongodb connection error:", err))
 
 app.use(cors());
 app.use(bodyParser.json());

  const bookSchema = new mongoose.Schema({
    title: String,
    author: String,
    price: Number,
  });

  const Book = mongoose.model("Book", bookSchema);

  //Read all books
  app.get("/books", async (req, res) => {
      try {
        const books = await Book.find();
        res.json(books);
      }catch (error){
        console.error(error);
        res.status(500).json("Could not get books from database");
      }
  });

  //Create a new book
  app.post("/books", async (req, res )=>{
    try {
        const book = new Book(req.body);
        const savedBook = await book.save();
        res.status(201).json(savedBook);
}catch (error) {
    res.status(400).json({error: error.message});
}
  });

  //Get one book by ID
  app.get("/books/:id", async (req, res) => {
    try{
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({error: "Book not found"});
    res.json(book);
    } catch (error) {
        res.status(400).json({error: "Invalid ID"});
    }
  });

  //Update a book
  app.put("/books/:id", async (req,res) => {
    try {
            const book = await Book.findByIdAndUpdate(req.params.id, req.body, {new: true})
            if (!book) return res.status(404).json({error: "Book not found"});
             res.json(book);
         } catch (error) {
            res.status(400).json({error: "Could not update book"});
         }
  });

  //Delete a book
  app.delete("/books/:id", async (req, res) => {
    try {
       const deleted = await Book.findByIdAndDelete(req.params.id);
       if(!deleted) return res.status(404).json({error: "Book not found"});
        res.json({message: "Book has been deleted succesfully"});
    } catch (error) {
        res.status(400).json({error: "Could not delete book"});
        
    }
  });

//Start server and listening for connections
app.listen(port, () =>{
    console.log("server is running at port 3000");
});
