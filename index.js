const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'welcome to the library management system'
    })
});
app.all(/.*/ , (req,res) =>{
    res.status(404).json({
        message: 'route not found'
    })
})

// Start the server
const PORT =  3000 ;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});