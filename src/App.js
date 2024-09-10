
import React from 'react';
import { TodoCounter } from './TodoCounter';
import { TodoSearch } from './TodoSearch';
import { TodoList } from './TodoList';
import { TodoItem } from './TodoItem';
import { TodoButton } from './TodoButton';

const defaultTodos = [
  { text: 'Cortar cebolla', completed: true },
  { text: 'Tomar el curso de intro a React', completed: false },
  { text: 'Llorar con la llorona', completed: false },
  { text: 'Cortar cebolla2', completed: true },
];
function App() {
  const [todos, setTodos] = React.useState(defaultTodos);
  // registrar y mostrar palabra a buscar
  const [searchValue, setSearchValue] = React.useState('');
  // end registrar y mostrar palabra a buscar
  // contar todos
  const todoTrue = todos.filter(todo => todo.completed === true).length;
  const totalTodos = todos.length;
  // end contar todos

  const searchedTodos = todos.filter
    ((todo) => {
      return todo.text.toLowerCase().includes
        (searchValue.toLowerCase())
    });
  // actualizar todo a completado
  const completeTodo = (text) => {
    const newTodos = [...todos];
    const todoIndex = newTodos.findIndex(
      (todo) => todo.text === text);
    newTodos[todoIndex].completed = true;
    setTodos(newTodos);
  };
  // actualizar todo a completado
  // borrar todo a completado
  const deleteTodo = (text) => {
    const newTodos = [...todos];
    const todoIndex = newTodos.findIndex(
      (todo) => todo.text === text);
    newTodos.splice(todoIndex, 1);
    setTodos(newTodos);
  };
  // borrar todo a completado
  return (
    <React.Fragment>
      <TodoCounter
        completadas={todoTrue}
        total={totalTodos} />
      <TodoSearch
        searchValue={searchValue}
        setSearchValue={setSearchValue} />
      <TodoList >
        {searchedTodos.map(todo => (
          <TodoItem
            key={todo.text}
            text={todo.text}
            completed={todo.completed}
            onComplete={() => completeTodo(todo.text)}
            onDelete={() =>
              deleteTodo(todo.text)} />
        ))}
      </TodoList>
      <TodoButton />
    </React.Fragment>
  );
}

export default App;
