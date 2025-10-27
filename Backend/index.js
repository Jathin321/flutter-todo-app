const app = require('./app');
const db = require('./db');
const user = require('./models/user');
const Todo = require('./models/todo');

const PORT = 3030;

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
