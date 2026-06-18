const express = require('express')
const mongoose = require('mongoose')
const router = require('./routes')
const session = require('express-session')
const { checkAuth } = require('./utils/auth')

const app = express()

mongoose.connect('mongodb://manojreddyv7028_db_user:qr4qgCobwy5KBpNz@ac-uubx5hb-shard-00-00.ws95dps.mongodb.net:27017,ac-uubx5hb-shard-00-01.ws95dps.mongodb.net:27017,ac-uubx5hb-shard-00-02.ws95dps.mongodb.net:27017/?ssl=true&replicaSet=atlas-6wvyxp-shard-0&authSource=admin&appName=Cluster0&retryWrites=true&w=majority')
.then(res => {
    console.log("connected to mongo")
}).catch(err => {
    console.log(err)
})

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(session({
    secret:"dummyKey",
    resave:true,
    saveUninitialized:true
}))

app.set('view engine','ejs')

app.use(checkAuth)

app.use(router)



// app.use((req, res, next) => {
//   console.log(req.body);
//   next();
// });

app.listen(3000,()=>{
    console.log("listening to server 3000")
})