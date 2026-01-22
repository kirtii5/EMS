const express = require('express');
const app = express();
const morgan = require('morgan');
const middleware = require('./middlewares/error.middleware');
const cors = require('cors');

app.use(cors({
    origin: '*',
}));

app.use(morgan('dev'));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Home");
});
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/users', require('./routes/user.routes'));
app.use('/api/departments', require('./routes/department.routes'));
app.use('/api/attendance', require('./routes/attendance.routes'));
app.use(middleware);

module.exports = app;
