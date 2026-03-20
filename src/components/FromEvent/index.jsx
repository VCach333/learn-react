import './style.css'

import { useState } from 'react'

import GeneralButton from '../GeneralButton'

export default function FromEvent() {

    const [userName, setUserName] = useState(null)

    function createUser(event) {
        event.preventDefault()
        alert(`Usuário ${userName} Cadastrado`)
    }

    return (

        <div className="form--content">
            <form onSubmit={createUser}>
                <input
                    type="text"
                    placeholder="nome.."
                    onChange={(elem) => setUserName(elem.target.value)}
                />

                <GeneralButton
                    type='submit'
                    label='Cadastar'
                />
            </form>
        </div>
    )
}