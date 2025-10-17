const express = require('express');
const router = express.Router();
const auth = require('../controllers/auth.controller');
const profile = require('../controllers/profile.controller');

router.post('/signup', auth.signup)
router.post('/signin', auth.signin)
router.get('/:username', profile.getProfile)
router.put('/:username', profile.editProfile)
router.patch('/:username', profile.changeProfile)
router.delete('/:username', profile.deleteProfile)

module.exports = router;