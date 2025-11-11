const express = require('express');
const router = express.Router();
const auth = require('../controllers/auth.controller');
const profile = require('../controllers/profile.controller');
const validation = require('../middlewares/validation.middleware');
const verifyToken = require('../middlewares/auth.middleware');
const dashboard = require("../controllers/dashboard.controller");

router.post('/signup', validation, auth.signup);
router.post('/signin', validation, auth.signin);
router.get('/dashboard', verifyToken, dashboard.dashboard);
router.get('/:username', verifyToken, profile.getProfile);
router.put('/:username', verifyToken, profile.editProfile);
router.patch('/:username', verifyToken, profile.changeProfile);
router.delete('/:username', verifyToken, profile.deleteProfile);

module.exports = router;