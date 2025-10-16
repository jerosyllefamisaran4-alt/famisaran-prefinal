const express = require('express')
const app = express()

const PORT = 3005

const db =require('./models')

db.sequilize.sync().then(() => {
    app.listen(PORT,
        () => console.log('Server Running at http://localhost:${PORT}')
    )
})