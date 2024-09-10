function TodoButton() {
  return (
    <button style={{
      padding: '0.5em',
      margin: '0.5em',
      backgroundColor: 'white',
      color: 'black',
      border: '1px solid #000',
      borderRadius: '5px',
    }}
      onClick={() => {
        alert('Crear ToDo');
      }}>Crear ToDo</button>
  );
}

export { TodoButton };