const express = require('express')

const router = express.Router()

// TODO

router.get('/', async function(req, res, next) {
    console.log('A request is made to the home page')
    res.render('home')
})

router.get('/calculate', function(req, res, next) {
    const formData = req.query
    const height = formData.height
    let weight = formData.weight
    const bmiResults = weight / (height ** 2)
    console.log(bmiResults)

    res.render('results', { bmi: bmiResults })
})


module.exports = router