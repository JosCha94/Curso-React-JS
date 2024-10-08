import React from 'react';
import { TodoCounter } from '../TodoCounter';
import { TodoSearch } from '../TodoSearch';
import { TodoList } from '../TodoList';
import { TodoItem } from '../TodoItem';
import { TodoButton } from '../TodoButton';

function AppUI({
  loading,
  error,
  totalTodos,
  todoTrue,
  searchValue,
  setSearchValue,
  searchedTodos,
  completeTodo,
  deleteTodo,
}) {
  return (
    <React.Fragment>
      <TodoCounter
        completadas={todoTrue}
        total={totalTodos} />
      <TodoSearch
        searchValue={searchValue}
        setSearchValue={setSearchValue} />
      <TodoList >
        {loading && <p>Cargando...</p>}
        {error && <p>Ocurrio un error</p>}
        {!loading && searchedTodos.length === 0 && <p>No hay tareas</p>}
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

export { AppUI };