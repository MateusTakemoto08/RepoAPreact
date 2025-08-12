import { useState } from "react";
import { Fragment } from "react/jsx-runtime";
// import { MouseEvent } from "react";


// Formato dos dados de entrada
interface Props {
  itens: String[];
  titulo: String;
  // Funcao que será Executada quando um item for selecionado
  onSelecionarItem: (item: String) => void;
}


function ListGroup(dados: Props) {
 
  const { itens, titulo, onSelecionarItem } = dados;


  // Alterações para trabalhar com estado do React
  const [itemSelecionado, selecionarItem] = useState(-1);


  return (
    <Fragment>
      {/* titulo passa a ser dinamico */}
      <h1>{titulo}</h1>
      <ul className="list-group">
        {itens.length == 0 && <p> Não existem itens a ser renderizados </p>}
        {itens.map((item, indice) => (
          <li
            key={indice}
            className={
              itemSelecionado === indice
                ? "list-group-item active"
                : "list-group-item"
            }
            onClick={() => {
              selecionarItem(indice); //função criada por useState
             
              // funcao que será executada
              // no contexto do componente pai
              // quando um item for selecionado
              onSelecionarItem(item)  
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </Fragment>
  );
}
export default ListGroup;
