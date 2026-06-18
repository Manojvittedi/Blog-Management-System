const mongoose = require('mongoose')
const Schema = mongoose.Schema

const userSchema = new Schema({
    name:{
        type : String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
},{timestamps:true})

const BlogUsers = mongoose.model('BlogUsers',userSchema) // connecting to DB

module.exports = BlogUsers //exporting here, to import and use it in controllers(index.js)