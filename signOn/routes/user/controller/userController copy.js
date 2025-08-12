const { isAlpha, isStrongPassword, isAlphanumeric } = require('validator');
const User = require('../model/User');
const bcrypt = require('bcryptjs');
const { default: isEmail } = require('validator/lib/isEmail');

async function signUp(req, res) {
   
    try {
        if(!req.body) {
            res.status(400).json({ message: "body is required" })
        } else if(
            !req.body.firstName ||
            !req.body.lastName ||
            !req.body.userName || 
            !req.body.email || 
            !req.body.password){
                res.status(400).json({message: " must fill out all required fields"});
        } else {
            const { firstName, lastName, userName, email, password } = req.body;
            const errorObj = {};
            if( !isAlpha(firstName)|| !isAlpha(lastName) ){
                errorObj.nameError = "First and lst name must be alphanumeric";
                //res.json({message: "First and lst name must be alphanumeric"});
            } 
            if(!isEmail(email)){
                errorObj.emailError = "email must be valid";
                //res.json({message: "email must be valid"});
            } 
            if(!isStrongPassword(password)){
                errorObj.passwordError = "password must be 8 char long and 1 symbol, 1 uppercase, 1 lowercase, 1 number";
                //res.json({message: "password must be 8 char long and 1 symbol, 1 uppercase, 1 lowercase, 1 number"});
            } 
            if(!isAlphanumeric(userName)){
                errorObj.userName = "username must be alphanumeric";
                //res.json({message: "username must be alphanumeric"});
            } 
            if(Object.keys(errorObj).length > 0){
                res.status(400).json({messaage: "Validation Error", payload: errorObj});
            } else {
                
                const newUser = new User({
                firstName,
                lastName,
                userName,
                email,
                password: await bcrypt.hash(password, 10)
            })
            await newUser.save();
            res.json({ message: 'user created', payload: newUser });}}
               
            
        
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}



module.exports = {
    signUp
}