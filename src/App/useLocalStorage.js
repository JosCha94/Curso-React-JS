import React from 'react';

function useLocalStorage(itemName, initialValue) {

  const [item, setItem] = React.useState(initialValue);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);


  React.useEffect(() => {
    setTimeout(() => {
      try {
        const localStorageItem = localStorage.getItem(itemName);
        let storageItem;
        if (localStorageItem) {
          storageItem = JSON.parse(localStorageItem);
          setItem(storageItem);
        } else {
          localStorage.setItem(itemName, JSON.stringify(initialValue));
          storageItem = initialValue;
        }
        setLoading(false);
      } catch (error) {
        setLoading(false);
        setError(true);
      }

    }, 2000);
  }, []);

  const saveItem = (newItem) => {
    const stringTodos = JSON.stringify(newItem);
    localStorage.setItem(itemName, stringTodos);
  };

  return {
    item,
    saveItem,
    loading,
    error
  };
}

export { useLocalStorage };