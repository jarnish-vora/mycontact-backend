const express = require('express');
const router = express.Router();
const {getcontacts} = require('../controllers/contactsController');
const { createcontacts } = require('../controllers/contactsController');
const { updatecontacts } = require('../controllers/contactsController');
const { deletecontacts } = require('../controllers/contactsController');
const { getcontact } = require('../controllers/contactsController');
const validateToken = require('../middleware/validateTokenHandler');

router.use(validateToken);
router.route('/' ).get(getcontacts).post(createcontacts);
    
router.route('/:id' ).get (getcontact).put (updatecontacts).delete(deletecontacts);

module.exports = router; 