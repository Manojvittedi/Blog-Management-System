const Blogs = require("../models/blogs")

const myBlogs = async (req,res) =>{
    const userId = req.session.userId
    const myBlogs = await Blogs.find({userId})
    res.render('myBlogs',{data:myBlogs})
}

const home = async (req,res)=>{
    const perPage = 3
    const page = req.query.page || 1
    const sort = req.query.sort || 'title'

    try{
        const count = await Blogs.countDocuments()
        const pages = Math.ceil(count/perPage)
        const myBlogs = await Blogs.find().sort({[sort]:1}).skip(pages*(page-1)).limit(perPage)
        res.render('home',{data:myBlogs,pages,sort,page})
    }catch(error){

    }
    
}

const addBlog = (req,res) =>{
    res.render('addBlog',{message:null})
}

const editBlog = async (req,res) =>{
    const {blogId} = req.query
    const blogData = await Blogs.findOne({_id:blogId}) 
    res.render('editBlog',{message:null,data:blogData})
}

const createBlog = (req,res) =>{
    try{
        const {title,body} = req.body;
        const newBlog = new Blogs({title,body,userId:req.session.userId})
        newBlog.save()
        .then(response =>{
            console.log("hello response here here",response)
            res.redirect('/myBlogs')
        })
        .catch(error =>{
            res.render('addBlog',{message:"blog cannot be saved at the moment, please try later"})
        })
    }catch(error){
        res.render('addBlog',{message:"blog cannot be created at the moment"})
    }
    
}

const updateBlog = (req,res) =>{
    try{
        const {blogId} = req.query
        Blogs.findByIdAndUpdate({_id:blogId},req.body)
        .then(response =>{
            res.redirect('/myBlogs')
        })
        .catch(error =>{
            res.render('editBlog',{message:"cannot edit blog, please try again later."})
        })
    }
    catch(error){
        res.render('editBlog',{message:"cannot edit blog due to server error, please after sometime"})
    }
}

const deleteBlog = (req,res) =>{
    try{
        const {blogId} = req.query
        Blogs.findOneAndDelete({_id:blogId})
        .then(response =>{
            console.log("deleted response")
            res.redirect('/myBlogs')
        })
        .catch(err =>{
            res.redirect('/myBlogs')
        })
    }catch(err){
        console.log(err);
    }
}

module.exports = {
    myBlogs,
    addBlog,
    createBlog,
    deleteBlog,
    editBlog,
    updateBlog,
    home
}