import './App.css';

import {useState} from 'react'

import CardUser from './components/CardUser'
import BasicEvent from './components/BasicEvent'
import FormEvent from './components/FromEvent'
import IfRender from './components/IfRender'
import List from './components/List'
import LiftStateSeter from './components/LiftStateSeter'
import LiftStateGeter from './components/LiftStateGeter'

function App() {

  const listItens = ['React', 'Vue', 'Angular']
  const [name, setName] = useState(null)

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

      <div className="lift-state--content">
        <LiftStateSeter setName={setName} />
        <LiftStateGeter name={name} />
      </div>
    </>
  );
}

export default App;
