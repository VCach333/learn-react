import './style.css'

import { useState } from 'react'

import GeneralButton from '../GeneralButton'
import GeneralInput from '../GeneralInput'

export default function FromEvent() {

    const [userName, setUserName] = useState(null)

    function createUser(event) {
        event.preventDefault()
        alert(`Usuário ${userName} Cadastrado`)
    }

    return (

        <div className="form--content">
            <form onSubmit={createUser}>
                
                <GeneralInput
                    type='text'
                    placeholder='nome..'
                    onChange={(event) => setUserName(event.target.value)}
                />

                <GeneralButton
                    type='submit'
                    label='Cadastar'
                />
            </form>
        </div>
    )
}