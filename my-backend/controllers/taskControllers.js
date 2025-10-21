const Task = require("../models/taskModel");

exports.getAllTasks = (req, res) => {
    Task.getAll((err, result) => {
        if(err) res.status(500).send(err)
        else res.json(result)
    })
};3

exports.getTaskById = (req, res) => { 
    Task.getById(req.params.id, (err, result)=> {
        if(err) res.status(500).send(err)
        else res.json(result)
    })
};

exports.createTask = (req, res) => {
    Task.create(req.body, (err, result) => {
        if(err) res.status(500).send(err)
        else res.json({message: 'Task added successfully'})
   })
}

exports.updateTask = (req, res) => {
    Task.update(req.params.id, req.body, (err, result) => {
        if(err) res.status(500).send(err)
        else res.json({message: 'Task updated successfully'})
        
    })
}

exports.deleteTask = (req, res) => {
    Task.delete(req.params.id, (err, result) => {
        if(err) res.status(500).send(err)
        else res.json({message: 'Task deleted successfully'})


    })
}
