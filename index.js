//import json-server

const jsonServer = require('json-server')

//create backend application

const restServer = jsonServer.create()

//router

const router = jsonServer.router()


//middleware

const middleware = jsonServer.defaults()

//port
const PORT = 5000

//use

restServer.use(router)
restServer.use(middleware)

//listen


restServer.listen(PORT,()=>{
    console.log('SERVER IS LISTENING'+ PORT)
})