const express = require('express');
const router = express.Router();
let books = require('../data/books.json')

// router.get('/', (req, res) => {
//     res.status(200).json({
//         success: true,
//         data : books ,
//         message: "Books route"
//     });
// });

// this wont show anything cuz of our json file structure this would be good if our json file was as follows 
// {
//     "books": [
//       {
//         "id": 1,
//         "name": "Book 1"
//       }
//     ]
//   }
// but now its not like this so we should do const books = require(' ... ')
// instead of const {books} = require("...")


// without {} you will get entire exported value
// with {} :
// const { books } = require('../data/books.json');
// this means : "Take the books property from the object and store it in a variable called books."

router.get('/', (req ,res) => {
    res.status(200).json({
        data : books,
        message : "sucessfull"
    })
})
router.get('/:id',(req,res) =>{
    const {id} = req.params;
    const book = books.find((elem) => elem.id === Number(id)) // this returns an object with a particular id 
    if(!book){
        return res.status(404).json({
            success : false,
            message : "book not found"
        })
    }
    res.status(200).json({
        success : true,
        data : book
    })
})

router.post('/',(req,res) => {
    // pehle body se details lenge 
    const {id,title,author,price,genre} = req.body
    if(!id || !title || !author || !price || !genre){
        return res.status(400).json({
            success : false,
            message : "please provide all the required fields"
        })
    } else if(books.find((elem) =>(elem.id === id ))){
        res.status(400).json({
            message : 'Book already exists'
        })
    } else {
        // push karenge 
        books.push({id,title,author,price,genre});
        res.status(201).json({
            message : 'added successfully'
        })
    }
})

router.put('/:id',(req,res) =>{
     const {id} = req.params
     const {title , author , genre , price , publishedYear} = req.body
     const book  = books.find((each) => (each.id === Number(id))) 
     if(!book) {
        res.status(404).json({
            message : 'no such book exists'
        })
     }

     // Updating 
     book.title= title
     book.author = author
     book.genre = genre
     book.price = price
     book.publishedYear = publishedYear;

    res.status(201).json({
        message : "successfully updated",
        data: book 
    })
})
router.delete('/:id' , (req,res) => {
    const {id} = req.params // returns id as a string 
    const newBooks = books.filter((each) => (each.id !== Number(id)))
    books = newBooks
    res.status(200).json({
        'message' : "books deleted sucessfully"
    })
})

module.exports = router;
