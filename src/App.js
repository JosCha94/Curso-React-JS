
import React from 'react';
import { TodoCounter } from './TodoCounter';
import { TodoSearch } from './TodoSearch';
import { TodoList } from './TodoList';
import { TodoItem } from './TodoItem';
import { TodoButton } from './TodoButton';

// const defaultTodos = [
//   { text: 'Cortar cebolla', completed: true },
//   { text: 'Tomar el curso de intro a React', completed: false },
//   { text: 'Llorar con la llorona', completed: false },
//   { text: 'Cortar cebolla2', completed: true },
// ];

// localStorage.setItem('TODOS_V1', JSON.stringify(defaultTodos));
// localStorage.removeItem('TODOS_V1');

function useLocalStorage(itemName, initialValue) {
  const localStorageItem = localStorage.getItem(itemName);
  let storageItem;
  if (localStorageItem) {
    storageItem = JSON.parse(localStorageItem);
  } else {
    localStorage.setItem(itemName, JSON.stringify(initialValue));
    storageItem = initialValue;
  }

  const [item, setItem] = React.useState(storageItem);

  const saveItem = (newItem) => {
    const stringTodos = JSON.stringify(newItem);
    localStorage.setItem(itemName, stringTodos);
    setItem(newItem);
  };

  return [item, saveItem];
}


function App() {
  // const localStorageTodos = localStorage.getItem('TODOS_V1');
  // let storageTodos;
  // if (localStorageTodos) {
  //   storageTodos = JSON.parse(localStorageTodos);
  // }
  // else {
  //   localStorage.setItem('TODOS_V1', JSON.stringify([]));
  //   storageTodos = [];
  // }



  const [todos, saveTodos] = useLocalStorage('TODOS_V1', []);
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

  // const saveTodos = (newTodos) => {
  //   const stringTodos = JSON.stringify(newTodos);
  //   localStorage.setItem('TODOS_V1', stringTodos);
  //   setTodos(newTodos);
  // }

  // actualizar todo a completado
  const completeTodo = (text) => {
    const newTodos = [...todos];
    const todoIndex = newTodos.findIndex(
      (todo) => todo.text === text);
    if (newTodos[todoIndex].completed === true) {
      newTodos[todoIndex].completed = false;
    } else {
      newTodos[todoIndex].completed = true;
    }
    saveTodos(newTodos);
  };
  // actualizar todo a completado
  // borrar todo a completado
  const deleteTodo = (text) => {
    const newTodos = [...todos];
    const todoIndex = newTodos.findIndex(
      (todo) => todo.text === text);
    newTodos.splice(todoIndex, 1);
    saveTodos(newTodos);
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
