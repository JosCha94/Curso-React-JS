import React from 'react';

function TodoSearch({ searchValue, setSearchValue }) {

  return (
    <input
      placeholder="Cebolla"
      style={{
        margin: '0.5em',
        width: '100%',
        height: '3em',
      }}
      value={searchValue}
      onChange={(event) => {
        setSearchValue(event.target.value);
      }}
    />
  );
}

export { TodoSearch };