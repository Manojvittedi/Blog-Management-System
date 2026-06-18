const express = require('express')
const router = express.Router()
const {requireAuth} = require('./utils/auth')

const {signuppage, loginpage,signup,login,allUsers,logout} = require('./controllers/userController')
const {myBlogs,addBlog,createBlog, deleteBlog, editBlog, updateBlog,home} = require('./controllers/blogController')

router.get('/signup',signuppage)

router.get('/login',loginpage)

router.post('/signup', signup)

router.post('/login',login)

router.get('/allusers',requireAuth, allUsers)

router.get('/logout',logout)

router.get('/',home)

router.get('/home',home)

router.get('/myBlogs',requireAuth,myBlogs)

router.get('/addBlog',requireAuth,addBlog)

router.get('/editBlog',editBlog)

router.post('/createBlog',requireAuth,createBlog)

router.post('/updateBlog',updateBlog)

router.get('/deleteBlog',deleteBlog)

module.exports = router