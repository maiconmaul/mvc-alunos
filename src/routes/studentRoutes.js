const express = require('express');
const c = require('../controllers/studentController');
const router = express.Router();

router.get('/', c.listAll);                      
router.get('/:ra', c.getOne);                    
router.post('/', c.create);                      
router.put('/:ra', c.update);                    
router.delete('/:ra', c.remove);                 

router.post('/:ra/courses', c.addCourse);                
router.put('/:ra/courses/:index', c.updateCourse);       
router.delete('/:ra/courses/:index', c.removeCourse);    

module.exports = router;
