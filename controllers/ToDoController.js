const Todo = require('../models/todo')

//GET 
exports.getAll= async(req, res, next)=>{
    try {
        const todos = await Todo.findAll();
        res.json(todos);
    } catch(err) {
        next(err)
    }
        
};
//create
exports.create= async(req, res, next)=>{
    try {        
        const{title}=req.body;
        Todo.create({title});
        const newTodo = await Todo.create({title});
        res.status(201).json(newTodo);
    } catch(err) {
        next(err)
    }
}
//update
exports.update= async(req, res, next)=>{
    try {        
        const{title,completed}=req.body;
        const updated = await Todo.update({title,completed},{where: {id:req.params.id}});

        const updatedtodo = await Todo.findByPk(req.params.id);
        res.status(201).json(updatedtodo);
    } catch(err) {
        next(err)
    }
}
//delete
exports.deleted= async(req, res, next)=>{
    try {        
        const delated = await Todo.destroy({where: {id:req.params.id}});
        res.status(204).end();
    } catch(err) {
        next(err)
    }
}