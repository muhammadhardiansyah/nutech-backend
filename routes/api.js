const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/auth');
const upload = require('../middleware/upload');

const membership = require('../controllers/membershipController');
const information = require('../controllers/informationController');
const transaction = require('../controllers/transactionController');

const uploadImage = (req, res, next) => {
    upload.single('file')(req, res, (err) => {
        if (err) return res.status(400).json({ status: 102, message: err.message || "Format Image tidak sesuai", data: null });
        next();
    });
};

router.post('/registration', membership.register);
router.post('/login', membership.login);
router.get('/profile', authMiddleware, membership.getProfile);
router.put('/profile/update', authMiddleware, membership.updateProfile);
router.put('/profile/image', authMiddleware, uploadImage, membership.updateProfileImage);

router.get('/banner', information.getBanners);
router.get('/services', authMiddleware, information.getServices);

router.get('/balance', authMiddleware, transaction.getBalance);
router.post('/topup', authMiddleware, transaction.topup);
router.post('/transaction', authMiddleware, transaction.payment);
router.get('/transaction/history', authMiddleware, transaction.getHistory);

module.exports = router;