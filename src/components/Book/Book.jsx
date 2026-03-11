import styles from "./Book.module.css";

function Book(props) {
  return (
    <div className={styles.container}>
      <p>Название: {props.title}</p>
      <p>Автор: {props.author}</p>
      <p>Год: {props.year}</p>
    </div>
  );
}

export default Book;
