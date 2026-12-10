const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema({
  // Define workout schema properties here
exercise: String,
weight: Number,
reps: Number,
sets: Number,
duration: Number,
date: Date,
notes: String,
}); 
{
    collection: 'workouts' // Specify the collection name
}



module.exports = mongoose.model('Workout', workoutSchema);