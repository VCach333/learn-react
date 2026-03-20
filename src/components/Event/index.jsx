import './style.css'

function Event() {

    function showAlert() {

        alert('Fui disparado!')
    }

    return (

        <>
            <button
                className="event-btn"
                onClick={showAlert}
            >
                Gatilho-Evento
            </button>
        </>
    )
}

export default Event