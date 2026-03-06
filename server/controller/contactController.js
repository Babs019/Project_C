import expess from "express"
import { ContactModel } from "../models/contact.js"

const createContact = async (req, res) => {
    const { name, email, phone, address } = req.body;

    try {
        const newContact = new ContactModel({
            name,
            email,
            phone,
            address,
            postedBy: req.user._id
        })

        const result = await newContact.save()
        return res.status(201).json({ success: true, ...result._doc })
    } catch (err) {
        return res.status(500).json(err.message)
    }
};

const getContacts = async (req, res) => {
    try {
        const contacts = await ContactModel.find({postedBy: req.user._id})
        return res.status(200).json({success: true, contacts})
    } catch(err) {
        return res.status(500).json({error: err.message})
    }
}

const getContact = async (req, res) => {
    const {id} = req.params
    try {
        const contact = await ContactModel.findById({_id: id})
        if (!contact) {
            return res.status(404).json({ error: "Contact not found" })
        }
        return res.status(200).json({ success: true, ...contact._doc })
    } catch (err) {
        return res.status(500).json({ error: err.message })
    }
}

const updateContact = async (req, res) => {
    const {id} = req.params
    const { name, email, phone, address } = req.body
    try {
        const contact = await ContactModel.findByIdAndUpdate({_id: id}, {...req.body}, {new: true})
        if (!contact) {
            return res.status(404).json({ error: "Contact not found" })
        }
        contact.name = name
        contact.email = email
        contact.phone = phone
        contact.address = address
        const updatedContact = await contact.save()
        return res.status(200).json({ success: true, ...updatedContact._doc })
    } catch (err) {
        return res.status(500).json({ error: err.message })
    }
}

const deleteContact = async (req, res) => {
    const {id} = req.params
    try {
        const contact = await ContactModel.findByIdAndDelete({_id: id})
        if (!contact) {
            return res.status(404).json({ error: "Contact not found" })
        }
        return res.status(200).json({ success: true, message: "Contact deleted successfully" })
    } catch (err) {
        return res.status(500).json({ error: err.message })
    }
}

export {createContact, getContacts, getContact, updateContact, deleteContact}