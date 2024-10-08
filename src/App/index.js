import React from 'react';
import { useLocalStorage } from './useLocalStorage.js';
import { AppUI } from './AppUI.js';

// const defaultTodos = [
//   { text: 'Cortar cebolla', completed: true },
//   { text: 'Tomar el curso de intro a React', completed: false },
//   { text: 'Llorar con la llorona', completed: false },
//   { text: 'Cortar cebolla2', completed: true },
// ];

// localStorage.setItem('TODOS_V1', JSON.stringify(defaultTodos));
// localStorage.removeItem('TODOS_V1');

function App() {
  // Uso del hook useLocalStorage
  const {
    item: todos,
    saveItem: saveTodos,
    loading,
    error
  } = useLocalStorage('TODOS_V1', []);

  // Registrar y mostrar palabra a buscar
  const [searchValue, setSearchValue] = React.useState('');

  // Contar todos los todos y los completados
  const todoTrue = todos.filter(todo => todo.completed).length;
  const totalTodos = todos.length;

  // Filtrar todos según el valor de búsqueda
  const searchedTodos = todos.filter(todo =>
    todo.text.toLowerCase().includes(searchValue.toLowerCase())
  );

  // Actualizar un todo a completado/incompleto
  const completeTodo = (text) => {
    const newTodos = [...todos];
    const todoIndex = newTodos.findIndex(todo => todo.text === text);
    newTodos[todoIndex].completed = !newTodos[todoIndex].completed;
    saveTodos(newTodos);
  };

  // Borrar un todo
  const deleteTodo = (text) => {
    const newTodos = todos.filter(todo => todo.text !== text);
    saveTodos(newTodos);
  };

  // Renderizar el componente AppUI con las propiedades necesarias
  return (
    <AppUI
      loading={loading}
      error={error}
      totalTodos={totalTodos}
      todoTrue={todoTrue}
      searchValue={searchValue}
      setSearchValue={setSearchValue}
      searchedTodos={searchedTodos}
      completeTodo={completeTodo}
      deleteTodo={deleteTodo}
    />
  );
}

export default App;
