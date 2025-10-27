const express = require('express');
const Razorpay = require('razorpay');
const cors = require('cors');

const app = express();

// Razorpay credentials
const razorpay = new Razorpay({
    key_id: 'rzp_live_RYKLuOAUtxwsaN',  // Your Razorpay Key ID
    key_secret: '0ngw0Te0in2zRBoFsKiYinuZ'  // Your Razorpay Key Secret
});

app.use(cors());
app.use(express.json());

// Create Order Endpoint
app.post('/create-order', (req, res) => {
    const amount = 9900;  // Amount in paise
    const currency = 'INR'; // Currency (INR)
    const receipt = `order_${Date.now()}`;  // Unique receipt ID
    const notes = {
        customer_name: req.body.name || "Unknown",
        customer_email: req.body.email || "Unknown",
        customer_phone: req.body.phone || "Unknown"
    };

    const options = {
        amount: amount,  // Razorpay expects amount in paise
        currency: currency,
        receipt: receipt,
        notes: notes,
        partial_payment: false  // Disable partial payment
    };

    razorpay.orders.create(options)
        .then(order => {
            res.json(order);  // Send Razorpay order object as response
        })
        .catch(error => {
            res.status(500).json({ error: error.message });
        });
});

app.listen(5000, () => {
    console.log('Server running on port 5000');
});
