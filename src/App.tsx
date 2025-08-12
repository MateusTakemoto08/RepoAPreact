
import './App.css'
// import Mensagem from './Mensagem';
import ListGroup from "./components/ListGroup";


function App() {
  // return <div><Mensagem/></div>


  const itens = ["Campinas", "Valinhos", "Vinhedo", "Hortolandia"];

  const onSelecionarItem = (item: String) => {
    console.log(item);
  };


  return (
    <div>
      <ListGroup
        itens={itens}
        titulo={"Cidades"}
        onSelecionarItem={onSelecionarItem}
      />
    </div>
  );
}
export default App;
