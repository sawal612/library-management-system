const express = require('express');
const app = express();

const usersRouter = require('./routes/users.js')
const booksRouter = require('./routes/books.js')

// Middleware to parse JSON bodies
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'welcome to the library management system'
    })
});

/**
 * Routes: /users
 * Methods: GET
 * Description: Get all users
 * Access: Public
 * parameters: none
 */


app.use('/users',usersRouter);
app.use('/books',booksRouter);

// Start the server
const PORT =  3000 ;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

// instead of having all this in single page we can define this in a separte folder called routes