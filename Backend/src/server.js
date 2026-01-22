require('dotenv').config();
const app = require('./app');

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
    console.log('JWT_SECRET:', process.env.JWT_SECRET);
});
