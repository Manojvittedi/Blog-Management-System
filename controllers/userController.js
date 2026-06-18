
const Users = require('../models/users')
const bcrypt = require('bcrypt')
const base64 = require('base-64')

const signuppage = (req,res)=>{
    res.render('signup',{message : null})
}

const loginpage = (re,res)=>{
    res.render('login',{message : null})
}

const signup = async (req,res)=>{
    try{
        const {name,email,password} = req.body
        const existingUser = await Users.findOne({email})
        if(existingUser){
            // return res.status(400).json({
            //     message:"user already exists, try login"
            // })
            return res.render('signup',{message : "user already exists, try login"})
        }
        const hashedPassword = await bcrypt.hash(password,10)
        const newUser = new Users({name,email,password:hashedPassword})
        newUser.save()
        .then(response =>{
            // return res.status(200).json({
            //     message:"user created successfully"
            // })
            return res.render('login',{message:"user created successfully,login now"})
        })
        .catch(error =>{
            // return res.status(500).json({
            //     message:"user cannot be created, please try again"
            // })
            return res.render('signup',{message:"user cannot be created, please try again"})
        })
    }catch(err){
        //  return res.status(500).json({
        //     message:"user cannot be created due to server issue"
        // })
        return res.render('register',{message:"user cannot be created due to server issue, try after some time"})
    }
}

const login = async (req,res)=>{
    const {email,password} = req.body;
    const existingUser = await Users.findOne({email})
    if(!existingUser){
        return res.render('login',{message:"user with email does not exist, please signup before login"})
    }
    const passwordMatch = await bcrypt.compare(password,existingUser.password);
    if(passwordMatch){
        req.session.userId = existingUser._id;
        return res.redirect('/')
    }else{
        return res.render('login',{message:"password is incorrect, please enter correct password"})
    }
}

const logout = (req,res) =>{
    req.session.destroy(()=>{
        res.redirect('/home')
    })
}

const allUsers = (req,res) => {
    Users.find()
    .then(response => {
        res.json(response)
    }).catch(error=>{
        res.json(error)
    })
}

module.exports = {signuppage,loginpage,signup,login,allUsers,logout}