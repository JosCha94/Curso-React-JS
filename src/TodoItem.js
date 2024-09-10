import './estilos.css'
function TodoItem(props) {
  return (
    <li className="TodoItem">
      <span
        className={`TodoChk ${props.completed && 'TodoChk--active'}`}
        onClick={props.onComplete}>V</span>
      <label
        className={`TodoText ${props.completed && 'TodoText--underline'}`}>{props.text}</label>
      <span
        className="TodoClose TodoClose--deleted"
        onClick={props.onDelete}>X</span>
    </li>
  );
}

export { TodoItem };