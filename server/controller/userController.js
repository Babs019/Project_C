import express from "express"
import { UserModel } from "../models/user.js"
import { validationResult } from "express-validator"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config();

const Register = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array()})
    }
    const { name, email, password } = req.body;
    try {
        const userExist = await UserModel.findOne({email: email})
        if (userExist) {
            return res.status(400).json({ errors: [{ msg: "Email already exists" }], })
        }
        const hashPassword = await bcrypt.hash(password, 12)
        const newUser = new UserModel ({
            name,
            email,
            password: hashPassword
        })
        const result = await newUser.save()
        result._doc.password = undefined;

        return res.status(200).json ({ success: true, user: result._doc })
    } catch (err) {
        console.log(err)
            return res.status(500).json({ errors: [{ msg: "Server error" }] })
    }
    
}

const Login = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array()})
    }
    const { email, password } = req.body;
    try {
        const userExist = await UserModel.findOne({email: email})
        if (!userExist) {
            return res.status(400).json({ errors: [{ msg: "User does not exist" }], })
        }
        const isMatch = await bcrypt.compare(password, userExist.password)
        if (!isMatch) {
            return res.status(400).json({ errors: [{ msg: "Invalid credentials" }], })
        }
        const token = jwt.sign({ _id: userExist._id }, process.env.JWT_SECRET_KEY, { expiresIn: "5days" })
        
        const user = { ...userExist._doc, password: undefined}
        return res.status(200).json ({ success: true, user, token })
    } catch (err) {
        console.log(err)
            return res.status(500).json({ errors: [{ msg: "Server error" }] })
    }
};
    const Auth = async (req, res) => {
        return res.status(200).json({ success: true, user: {...req.user._doc} })
    }

export {Register, Login, Auth}