import CardUser from '../../components/CardUser'

function CardsPage() {

    return (

        <div id="cards-user--content">
            <CardUser func="UI/UX" />
            <CardUser name="Vlamdir Cach" tel="945217566" age={25} func="Software Enginner" pic="vladmir.png" />
            <CardUser name="Vlamdir Cach Dev" tel="950340779" age={23} func="Web Developer" pic="vladmir.jpg" />
        </div>
    )
}

export default CardsPage