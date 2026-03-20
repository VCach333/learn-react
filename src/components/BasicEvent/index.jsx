import './style.css'

import GeneralButton from '../GeneralButton'

function Event() {

    function showAlert() {

        alert('Fui disparado!')
    }

    return (

        <>
            <GeneralButton
                className='event-btn'
                onClick={showAlert}
                label='Gatilho-Evento'
                type='button'
            />
        </>
    )
}

export default Event