const mongoose = require('mongoose');

mongoose.connect(process.env.connectionString).then((res) => {
    console.log("Successfully connected to MongoDB");
}).catch((err) => {
    console.log(err);
})

