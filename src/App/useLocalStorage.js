import React from 'react';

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

export { useLocalStorage };