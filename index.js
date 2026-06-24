require('dotenv').config()

const express = require('express');
const cors =require('cors');
const router = require('./routes');

require('./config/mongooseConfig')

// Create an Express Application
const server = new express();

server.use(cors());

// Returns middleware that only parse json
server.use(express.json());

// for static file serving 
server.use('/uploads', express.static('./uploads'));

// Router
server.use(router)

const port = 3000;
server.listen(port, () => {
    console.log('Server is running in the port', port);
})