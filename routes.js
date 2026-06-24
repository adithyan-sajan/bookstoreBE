const express = require('express');
const { registerUser, loginUser, googleLogin } = require('./controllers/authController');
const jwtMiddleware = require('./middlewares/jwtMiddleware');
const multerConfig = require('./middlewares/multerMiddleware');
const { getAllUsers, deleteBook, deleteUser } = require('./controllers/adminController')
const { addBook, getAllBooks, getLimitedBooks, getSingleBook, buyBook, getBoughtBooks, getSoldBooks } = require('./controllers/bookController');
const { getUserDetails, updateProfile } = require('./controllers/userController');
const { addReview, getAllReviews } = require('./controllers/reviewController');
const jwtAdminMiddleware = require('./middlewares/jwtAdminMiddleware');

let router = new express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/googleLogin', googleLogin);
router.post('/addBook', jwtMiddleware, multerConfig.array('uploadedImages'), addBook);
router.get('/getAllBooks', jwtMiddleware, getAllBooks)
router.get('/getLimitedBooks', getLimitedBooks)
router.get('/getUserDetails', jwtMiddleware, getUserDetails)
router.get('/:id/getSingleBook', jwtMiddleware, getSingleBook)
router.patch('/:id/updateProfile', jwtMiddleware, multerConfig.single('proPic'), updateProfile)
router.post('/addReview', addReview)
router.get('/getAllReviews', getAllReviews)
router.get('/getAllUsers', jwtAdminMiddleware, getAllUsers)
router.post('/:id/buyBook', jwtMiddleware, buyBook)
router.get('/getBoughtBooks', jwtMiddleware, getBoughtBooks)
router.get('/getSoldBooks', jwtMiddleware, getSoldBooks)
router.delete('/:id/deleteBook', jwtAdminMiddleware, deleteBook)
router.delete('/:id/deleteUser', jwtAdminMiddleware, deleteUser)
router.get('/getAllUsers',jwtAdminMiddleware,getAllUsers)

module.exports = router;