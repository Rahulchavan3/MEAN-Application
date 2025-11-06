require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectMongo = require('./config/db.mongo');

const productRoutes = require('./routes/product.routes');
const userRoutes = require('./routes/user.routes');
const orderRoutes = require('./routes/order.routes');
const externalRoutes = require('./routes/external.routes');

const app = express();


app.use(bodyParser.json());
app.use(cors());


connectMongo();


app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/external', externalRoutes);


app.get('/health', (req,res)=> res.json({ ok: true }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log(`Server running on ${PORT}`));
