const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/ToDoController')

router.get('/todos', ctrl.getAll);
router.post('/todos',ctrl.create);
router.put('/todos/:id', ctrl.update);
router.delete('/todos/:id', ctrl.deleted);
// router.get('/todos/:id', ctrl.getOne);

module.exports = router;