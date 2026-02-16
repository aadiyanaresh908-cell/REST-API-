const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON (built-in to Express)
app.use(express.json());

// In-memory data store
let books = [
  { id: 1, title: 'Learn Node.js', author: 'Unknown' },
  { id: 2, title: 'Build a REST API', author: 'Unknown' },
];

// 1. HOME Route (To fix the "Cannot GET /" error)
app.get('/', (req, res) => {
  res.send('<h1>Book API is Running</h1><p>Navigate to <b>/books</b> to see the list.</p>');
});

// 2. GET all books
app.get('/books', (req, res) => {
  res.json(books);
});

// 3. GET book by ID
app.get('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }
  res.json(book);
});

// 4. POST new book
app.post('/books', (req, res) => {
  if (!req.body.title || !req.body.author) {
    return res.status(400).json({ message: 'Title and Author are required' });
  }

  const newBook = {
    id: books.length > 0 ? books[books.length - 1].id + 1 : 1,
    title: req.body.title,
    author: req.body.author
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// 5. PUT update book
app.put('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }

  books[bookIndex] = {
    id: bookId,
    title: req.body.title || books[bookIndex].title,
    author: req.body.author || books[bookIndex].author
  };

  res.json(books[bookIndex]);
});

// 6. DELETE book
app.delete('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const originalLength = books.length;
  books = books.filter(b => b.id !== bookId);

  if (books.length === originalLength) {
    return res.status(404).json({ message: 'Book not found' });
  }

  res.status(200).json({ message: `Book with ID ${bookId} deleted successfully` });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});