const Joi = require('joi')
const mongoose = require('mongoose')
const {genreSchema} = require('./genre')

const movieSchema = new mongoose.Schema({
   title:{ 
    type:[String],
    required: true,
    trim: true,
    minlength: 5,
    maxlength: 255 
},

genre:{
    type: genreSchema,
    required: true,
},

numberInStock:{
    type: Number,
    required: true,
    min:1,
    max:600
},

dailyRentalRate:{
    type: Number,
    min:0,
    max:255
}

})

const Movie = mongoose.model('Movie', movieSchema)

function validateMovie(movie){
    const schema = Joi.object({
        title: Joi.string().min(5).max(255).trim().required(),
        genreId: Joi.required(),
        numberInStock: Joi.number().min(1).max(600).required(),
        dailyRentalRate: Joi.number().min(0).max(255)

    })
    return schema.validate(movie)
}

exports.Movie = Movie
exports.validate = validateMovie