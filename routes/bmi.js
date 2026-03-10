const express = require('express')

const router = express.Router()

// TODO

// renders home page at root url
router.get('/', async function(req, res, next) {
    // console log can be seen when page is loaded
    console.log('A request is made to the home page')
    res.render('home')
})

router.get('/calculate', function(req, res, next) {
    const formData = req.query
    const height = formData.height
    let weight = formData.weight
    // calculates bmi based on user input
    const bmiResults = weight / (height ** 2)
    console.log(bmiResults)
    // if input is not a number or infinite it will render an error page
    if (isNaN(bmiResults) || !isFinite(bmiResults)) {
        return res.render('error')
    }
    // if input is valid, the results page will show.
    res.render('results', { bmi: bmiResults })
})


module.exports = router