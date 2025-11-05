import { useState } from 'react';

const bookShelf = (props) => {

  const [books, setBooks] = useState([]);

  const [newBook, setNewBook] = useState({ title: '', author: '' });

  const handleInputChange = (event) => {
    const target = event.target;
    setNewBook({ ...newBook, [target.name]: target.value });
  }

  const handleSubmit = (event) => {
    event.preventDefault();

    const newTitle = newBook.title;
    const newAuthor = newBook.author;
    const updatedBooks = [...books, { title: newTitle, author: newAuthor }];
    
    setBooks(updatedBooks)
    setNewBook({ title: "", author: "" })
  }

  return (
    <div className="bookshelfDiv">
      <div className="formDiv">
        <h3>Add a Book</h3>
        <form onSubmit={handleSubmit}>
          <label htmlFor="title">Title</label>
          <input type="text" name="title" id="title" onChange={handleInputChange} value={newBook.title} />

          <label htmlFor="author">Author</label>
          <input type="text" name="author" id="author" onChange={handleInputChange} value={newBook.author} />

          <button type="submit">Add Book</button>
        </form>
      </div>
      <div className="bookCardsDiv">
        {
          books.map((book, index) => (
            <div className="bookCard" key={index}>
              <h2>{book.title}</h2>
              <p>by {book.author}</p>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default bookShelf;