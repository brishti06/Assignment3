let express = require('express');
let router = express.Router();
let Workout = require('../models/workout');

/* Read Operation: Get all workouts */
router.get('/', async (req, res, next) => {
    try {
        const WorkoutList = await Workout.find();
        res.render('Workouts/list', 
            { title: 'Workouts', 
            WorkoutList: WorkoutList });

    } catch (err) {
        console.error(err);
        res.status(500).send({ Error: 'Error on Server' });
    }
});

/* Create Operation: Add a new workout */
router.get('/add', async (req, res, next) => {
    res.render('Workouts/add', { title: 'Add a new workout' });
});

router.post('/add', async (req, res, next) => {
    let newWorkout = req.body;

    Workout.create(newWorkout)
        .then(() => {
            res.redirect('/workouts');
        })
        .catch((err) => {
            console.error(err);
            res.status(500).send({ Error: 'Error on Server' });
        });
});

/* Update Operation: Edit an existing workout */
router.get('/edit/:id', async (req, res, next) => {
    try {
        const workout = await Workout.findById(req.params.id);
        res.render('Workouts/edit', { title: 'Edit Workout', workout: workout });
    } catch (err) {
        console.error(err);
        res.status(500).send({ Error: 'Error on Server' });
    }
});

/*Delete Operation: Delete an existing workout */
router.get('/delete/:id', async (req, res, next) => {
    try {
        await Workout.findByIdAndDelete(req.params.id);
        res.redirect('/workouts');
    } catch (err) {
        console.error(err);
        res.status(500).send({ Error: 'Error on Server' });
    }
});

router.post('/edit/:id', async (req, res, next) => {
    Workout.deleteOne({ _id: req.params.id })
        .then(() => {
            Workout.create(req.body)
        })
        .then(() => {
            res.redirect('/workouts');
        })
        .catch((err) => {
            console.error(err);
            res.status(500).send({ Error: 'Error on Server' });
        });
});


module.exports = router;
