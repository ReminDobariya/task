const { Router } = require('express');
const { protect } = require('../middleware/auth');
const { myProfile, updateProfile } = require('../controllers/user.controller');

const router = Router();

router.get('/me', protect, myProfile);
router.put('/me', protect, updateProfile);

module.exports = router;
