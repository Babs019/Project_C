import express from "express"
import { Register, Login, Auth } from "../controller/userController.js"
import { body } from "express-validator";
import { VerifyUser } from "../middleware/VerifyUser.js";
import { createContact, getContacts, getContact, updateContact, deleteContact } from "../controller/contactController.js";

// user routes
const router = express.Router();

router.post('/register',[
    body('name').trim().notEmpty().withMessage("Name is required"),
    body('email').trim().notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Invalid email format"),
    body('password').trim().notEmpty().withMessage("Password is required")
    .isLength({ min: 6, max: 20 }).withMessage("Password must be between 6 and 20 characters")
], Register)

router.post('/login',[
    body('email').trim().notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Invalid email format"),
    body('password').trim().notEmpty().withMessage("Password is required")
    .isLength({ min: 6, max: 20 }).withMessage("Password must be between 6 and 20 characters")
], Login)

router.get('/verify', VerifyUser, Auth)

// contact routes
router.post('/add-contact', VerifyUser, createContact)
router.get('/contacts', VerifyUser, getContacts)
router.get('/contact/:id', VerifyUser, getContact)
router.put('/update-contact/:id', VerifyUser, updateContact)
router.delete('/delete-contact/:id', VerifyUser, deleteContact)

export {router as Router}