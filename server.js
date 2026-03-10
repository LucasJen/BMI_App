const express = require('express')
const path = require('path')
const bmiRouter = require('./routes/bmi')

const app = express()

app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'hbs')
app.use('/', bmiRouter)
app.use(express.static('public'))
// TODO set up HBS

let server = app.listen(3000, function() {
    console.log('Server running on port 3000')
})