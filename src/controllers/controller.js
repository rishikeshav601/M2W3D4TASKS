let cart = [];
let users = ["rishi", "apple", "ball"];

//task1
const getPing = (req, res) => {
    res.json({ "response": "pong" });
}

//task2
const getWelcome = (req, res) => {
    const { name } = req.body;
    res.send(`Welcome, ${name}!`);
}

//task3
const postDouble = (req, res) => {
    const { number } = req.body;
    if (typeof number !== "number") {
        return res.status(400).json({ error: "Number is required" });
    }
    res.json({ result: number * 2 });
};

//task4
const getSquareRoot = (req, res) => {
    const { num } = req.params;
    const number = parseFloat(num);
    if (isNaN(number)) {
        return res.status(400).json({ error: "Invalid number" });
    }
    res.json({ result: Math.sqrt(number) });
};

//task5
const capitalizeUsers = (req, res) => {
    const capitalized = users.map(u => u.toUpperCase());
    res.json(capitalized);
};

//task6
const addToCart = (req, res) => {
    const { id, product, price } = req.body;
    if (!id || !product || !price) {
        return res.status(400).json({ error: "id, product, price required" });
    }
    cart.push({ id, product, price });
    res.json({ message: "Item added", cart });
};

//task7
const getCart = (req, res) => {
    res.json(cart);
};

//task8
const getCartTotal = (req, res) => {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    res.json({ total });
};

//tasak9
const updateCartItem = (req, res) => {
    const { id } = req.params;
    const { product, price } = req.body;
    let item = cart.find(i => i.id == id);
    if (!item) return res.status(404).json({ error: "Item not found" });

    if (product) item.product = product;
    if (price) item.price = price;
    res.json({ message: "Item updated", item });
};

//task10
const deleteCartItem = (req, res) => {
    const { id } = req.params;
    cart = cart.filter(i => i.id != id);
    res.json({ message: "Item deleted", cart });
};

module.exports = { getPing, getWelcome, postDouble, getSquareRoot, capitalizeUsers, addToCart, getCart, getCartTotal, updateCartItem, deleteCartItem };