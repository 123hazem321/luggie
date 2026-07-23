import app from './app.js';
import connectDB from './db/mongoose.js';

const port = 3000;

// Connect to MongoDB
connectDB();

app.listen(port, () => {
    console.log(`server is running on port: ${port}.`);
})

