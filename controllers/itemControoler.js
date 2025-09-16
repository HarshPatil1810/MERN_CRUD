const Item = require('../models/items');

exports.createItem = async (req, res) => {
    try{
        const {title , description} = req.body;
        if(!title) return res.status(400).json({ message :'Title is required' });
        const item = await Item.create({ title, description });
        res.status(201).json(item);
    }catch(err){
        console.log(err);
    }
};

exports.getItem = async (req, res) => {
    try{
        const items = await Item.find();
        res.status(200).json(items);
    }catch(err){
        console.log(err);
    }
};

exports.getItem = async (req, res) => {
    try{
        const item = await Item.findById(req.params.id);
        if(!item) return res.status(404).json({ message :'Item not found' });
        res.status(200).json(item);
    }catch(err){
        console.log(err);
    }
};

exports.updateItem = async (req, res) => {
    try{
    const updates = req.body;
    const item = await Item.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });       
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
    }catch(err){
        console.log(err);

    }
};


exports.deleteItem = async (req, res, next) => {
    try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item deleted' });
    } catch (err) {
    next(err);
    }
};
    