const express = require('express')
const app = express()
const mongoose = require('mongoose')
const genre = require('./routes/genres')
const customer = require('./routes/customers')
const movie = require('./routes/movies')
const rental = require('./routes/rentals')
const user = require('./routes/users')
const auth = require('./routes/auths')
const config = require('config')



if(!config.get('jwtPrivateKey')) {
    console.error('FATAL ERROR: jwtPrivateKey is not defined');
    process.exit(1);
}

mongoose.connect("mongodb://localhost/movieDataBase")
.then(() => console.log('connected to movieDataBase...'))
.catch(err => console.log(err, 'connection failed...') )

app.use(express.json())
app.use('/api/moviedocuments/genre', genre)
app.use('/api/moviedocuments/customers', customer)
app.use('/api/moviedocuments/movies', movie)
app.use('/api/moviedocuments/rentals', rental)
app.use('/api/moviedocuments/users/register', user)
app.use('/api/moviedocuments/users/login', auth)






const port = process.env.PORT || 3005

app.listen(port, console.log(`listening on port ${port}...`))