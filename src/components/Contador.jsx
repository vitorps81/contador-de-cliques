import React, { useState } from 'react';
import '../index.css'; 

const Contador = () => {
  const [count, setCount] = useState(0);

  const incrementarContador = () => {
    setCount(prev => prev + 1); 
  };

  return (
    <div className="contador-card" role="region" aria-label="Contador de cliques">
      <h1>Contador</h1>

      <div className="count-display" aria-live="polite" aria-atomic="true">
        {count}
      </div>

      <button
        className="btn-primary"
        onClick={incrementarContador}
        aria-label="Clique para incrementar o contador"
      >
        <span className="btn-icon">+</span>
        Clique aqui
      </button>

    </div>
  );
};

export default Contador;
