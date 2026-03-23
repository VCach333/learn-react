import './App.css';

import CardUser from './components/CardUser'
import BasicEvent from './components/BasicEvent'
import FormEvent from './components/FromEvent'
import IfRender from './components/IfRender'
import List from './components/List'

function App() {

  const listItens = ['React', 'Vue', 'Angular']

  return (

    <>
      <div id="cards-user--content">
        <CardUser func="UI/UX" />
        <CardUser name="Vlamdir Cach" tel="945217566" age={25} func="Software Enginner" pic="vladmir.png" />
        <CardUser name="Vlamdir Cach Dev" tel="950340779" age={23} func="Web Developer" pic="vladmir.jpg" />
      </div>

      <div className="event--content">
        <BasicEvent />

        <FormEvent />
      </div>

      <div className="if-render--content">
        <IfRender/>
      </div>

      <div className="list-render--content">
        <List title="Liguagens de Programação" itens={listItens}/>
        <List itens={[]}/>
      </div>
    </>
  );
}

export default App;
