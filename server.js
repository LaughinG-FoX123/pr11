const express = require('express')
const ejs = require('ejs');

const app = express();
app.use(express.json())
app.set('view engine', 'ejs')   

app.get('/', (req, responce) => {
    responce.send('Hello, express')
})


app.get('/user/:id', (req, res) => {
    res.json( { id: req.params.id } )
})










app.get('/book/:author/:title', (req, res) => {
    res.json({ 
        author: req.params.author,
        title: req.params.title
    } )
})










app.get('/search', (req, res) => {
    res.json( {
        query: req.query.q,
        limit: req.query.limit
    } )
})








app.post('/echo', (req, res) => {
    res.json(req.body)
})






app.use(express.urlencoded({ extended: true }))
app.post('/form', (req, res) => {
    res.json(req.body)
})










app.get('/data', (req, res) => {
    res.json({ "method": "GET" })
})

app.post('/data', (req, res) => {
    res.json( { "method": "POST", "body": req.body })
})





app.get('/check/:number', (req, res) => {
    const number = req.params.number
    if (number % 2 === 0) {
        res.send({ "result": "even" })
    } else {
        res.send( { "result": "odd" } )
    }
})






app.post('/analyze', (req, res) => {
    const json = req.body;

    const textLength = json.text.length

    let sum = 0;
    const numbers = json.numbers

    for (const num of numbers) {
        sum += num
    }

    const average = sum/numbers.length

    res.send({
        "length": textLength,
        "sum": sum,
        "average": average
    })
})  



// 10
app.get('/calc/:operation/:a/:b', (req, res) => {
    let result = 0;
    const a = parseInt(req.params.a)
    const b = parseInt(req.params.b)
    if(req.params.operation === 'add') {
        result = a + b
    } else if(req.params.operation === 'sub') {
        result = a - b
    } else if (req.params.operation === 'mul') {
        result = a * b
    } else if (req.params.operation === 'div') {
        result = a / b
    } else {
        res.send( { "error": "Unknown operation" }
        )
    }

    res.send({"result": result })
})








app.listen(3000, () => {
    console.log("Hello, express!")
})

