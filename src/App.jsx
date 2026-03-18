import './App.css';

import CardUser from './components/CardUser/'

function App() {

  return (

    <>
      <div id="cards-user--content">
        <CardUser name="Vlamdir Cach" tel="945217566" age={25} func="Software Enginner" pic="vladmir.png" />
        <CardUser name="Vlamdir Cach Dev" tel="950340779" age={23} func="Web Developer" pic="vladmir.jpg" />
        <CardUser name="Avatar Profile" tel="923100100" age={19} func="UI/UX" pic="avatar.png" />
      </div>
    </>
  );
}

export default App;
