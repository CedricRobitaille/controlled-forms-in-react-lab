
import './App.css';
import Bookshelf from './components/Bookshelf/Bookshelf.jsx';

import { useState } from 'react';

const App = () => {

  const [books, setBooks] = useState([
    { title: '', author: '' },
  ]);

  const [newBook, setNewBook] = useState({ title: '', author: '' });

  const handleInputChange = (event) => {
    const target = event.target;
    setNewBook({ ...newBook, [target.name]: target.value });
  }

  const handleSubmit = (event) => {
    event.preventDefault();

    const newTitle = newBook.title;
    const newAuthor = newBook.author;

    console.log("BOOK: ", newTitle, newAuthor)
  }

  return (
    <>
      <h1>My Bookshelf</h1>
      

      <form className="formDiv" onSubmit={handleSubmit}>
        <h3>Add a Book</h3>
        <div>
          <label htmlFor="title">Title</label>
          <input type="text" name="title" id="title" onChange={handleInputChange} />
        </div>
        <div>
          <label htmlFor="author">Author</label>
          <input type="text" name="author" id="author" onChange={handleInputChange} />
        </div>
        <button type="submit">Add Book</button>
      </form>

      <Bookshelf />
    </>
  );
};

export default App;
