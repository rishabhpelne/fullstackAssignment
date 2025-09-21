const express = require("express")
const bodyParser = require("body-parser")
const cors = require("cors")

const db = require("./db")

const statesRoute = require('./routes/states');
const citiesRoute = require('./routes/cities');
const peopleRoute = require('./routes/people');

const app = express()

app.use(bodyParser.json())

app.use(cors())

app.use('/api/states', statesRoute);
app.use('/api/cities', citiesRoute);
app.use('/api/people', peopleRoute);

const port = process.env.PORT || 5000

app.listen(port, ()=> {
    console.log(`Server is Running on - http://localhost:${port}`);
    
})