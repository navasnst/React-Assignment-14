const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const Customer = require('../models/Customer')



router.post('/', auth, async (req, res) => {
    try {
        const c = new Customer({ ...req.body, owner: req.user._id })
        const saved = await c.save()
        res.status(201).json(saved)
    } catch (err) {
        console.error(err)
        res.status(400).json({ message: err.message })
    }
})



router.get('/', auth, async (req, res) => {
    try {
        const list = await Customer.find({ owner: req.user._id }).sort({ createdAt: -1 })
        res.json(list)
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Server error' })
    }
})



router.put('/:id', auth, async (req, res) => {
    try {
        const customer = await Customer.findOneAndUpdate({ _id: req.params.id, owner: req.user._id }, req.body, { new: true })
        if (!customer) return res.status(404).json({ message: 'Not found' })
        res.json(customer)
    } catch (err) {
        console.error(err)
        res.status(400).json({ message: err.message })
    }
})



router.delete('/:id', auth, async (req, res) => {
    try {
        const removed = await Customer.findOneAndDelete({ _id: req.params.id, owner: req.user._id })
        if (!removed) return res.status(404).json({ message: 'Not found' })
        res.json({ message: 'Deleted' })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Server error' })
    }
})


module.exports = router