const express = require('express')
let users = require('../data/users.json');

const router = express.Router();

router.get('/',(req,res) => {
    res.status(200).json({
        success : true,
        data :  {users}
    })
})

/**
 * Routes: /users/{id}
 * Methods: GET
 * Description: Get all users by their ids
 * Access: Public
 * parameters: none
 */
router.get('/:id',(req,res) => {
    // id is written in params above so from where i m gonna get that id 
    const {id} = req.params
    const user = users.find((elem) => elem.id === Number(id))
    if(!user){
        return res.status(404).json({
            success : false,
            message : "user not found"
        })
    }
    return res.status(200).json({
        success : true,
        data : user
    })
    
})

/**
 * Routes: /users/{id}
 * Methods: POST
 * Description: register any user to system
 * Access: Public
 * parameters: none
 */
router.post('/',(req,res) => {
        // "id" ; "1",
        // "name" ; "John Doe",
        // "email"; "john.doe@example.com",
        // "subscriptionType" ; "Premium",
        // "subscriptionDate"; "2023-01-01",
        const{id,name,email,subscriptionType,subscriptionDate} = req.body;
        if(!id || !name || !email || !subscriptionType || !subscriptionDate){
            return res.status(400).json({
                success : false,
                message : "please provide all the required fields"
            })
        } else if(users.find((elem) => elem.id === Number(id))){
            return res.status(400).json({
                success : false,
                message : "user with this id already exists"
            })
        } 
        users.push({
            id,
            name,
            email,
            subscriptionType,
            subscriptionDate
        })
        res.status(201).json({
            success : true,
            message : "user registered successfully"
        })
})

/**
 * Routes: /users/{id}
 * Methods: PUT
 * Description: update any user's information
 * Access: Public
 * parameters: none
 */
router.put('/:id',(req,res) => {
    const {id} = req.params;
    const {data}= req.body;
    let user = users.find((elem) => elem.id === Number(id))
    if(!user){
        return res.status(404).json({
            success : false,
            message : "user not found"
        })
    }
    // with assign 
    // object.assign (user,data)

    // with spread operator 
    const updatedUser = users.map((elem) =>{
        if(elem.id === Number(id)) {
           return{
            ...elem ,
            ...data
           } 
        }
        return elem;
    })
    users = updatedUser
    return res.status(200).json({
        success : true,
        message : "updated successfully"
    })
})

/**
 * Routes: /users/{id}
 * Methods: DELETE
 * Description: delete any user's information
 * Access: Public
 * parameters: none
 */
router.delete('/:id' , (req,res) =>{
    const {id} = req.params
       const updatedUsers = users.filter((elem) => (elem.id) !== Number(id))
        users = updatedUsers
        res.status(200).json({
            message: "successfully Deleted"
        })
})

module.exports = router;