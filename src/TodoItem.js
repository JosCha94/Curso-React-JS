import './estilos.css'
function TodoItem(props) {
  return (
    <li className="TodoItem">
      <span className={`TodoChk ${props.completed && 'TodoChk--active'}`}>V</span>
      <label className={`TodoText ${props.completed && 'TodoText--underline'}`}>{props.text}</label>
      <span className="TodoClose TodoClose--deleted">X</span>
    </li>
  );
}

export { TodoItem };