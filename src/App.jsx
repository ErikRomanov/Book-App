import Book from "./components/Book/Book";
import "./App.css";

function App() {
  const title = "Harry Potter";
  const author = "J.K. Rowling";
  const year = 1997;

  return (
    <div>
      <Book title={title} author={author} year={year} />
    </div>
  );
}

export default App;
