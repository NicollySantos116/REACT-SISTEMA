import { useState } from 'react';

function Botao() {
  const [contador, setContador] = useState(0);

  const estiloBotao = { margin: '0 10px' }; 

  return (
    <>
      <p>Valor: {contador}</p>
      <button style={estiloBotao} onClick={() => setContador(contador + 1)}>Aumentar</button>
      <button style={estiloBotao} onClick={() => setContador(contador - 1)}>Diminuir</button>
      <button style={estiloBotao} onClick={() => setContador(0)}>Resetar</button>
    </>
  );
}

export default Botao;