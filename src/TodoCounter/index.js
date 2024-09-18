import './TodoCounter.css';
function TodoCounter({ completadas, total }) {
  return (
    <h1 className='TodoCounter'>
      Has completado <b>{completadas}</b> de <b>{total}</b> tareas</h1>
  );
}

export { TodoCounter };