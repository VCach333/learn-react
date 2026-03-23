import './App.css';

import CardUser from './components/CardUser'
import BasicEvent from './components/BasicEvent'
import FormEvent from './components/FromEvent'
import IfRender from './components/IfRender';

function App() {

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
    </>
  );
}

export default App;
