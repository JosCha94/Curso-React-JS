function TodoList(props) {
  return (
    <ul style={{
      margin: '0',
      padding: '0',
    }}>
      {props.children}
    </ul>
  );
}

export { TodoList };