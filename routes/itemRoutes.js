const express = require('express');
const router = express.Router();
const controller = require('../controllers/itemControoler')

router.route('/').get(controller.getItems).post(controller.createItem);
router.route('/:id').get(controller.getItem).put(controller.updateItem).delete(controller.deleteItem);

module.exports = router;