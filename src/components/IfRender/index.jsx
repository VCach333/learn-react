import { useState } from 'react'
import GeneralButton from '../GeneralButton'

function IfRender() {

    const [email, setEmail] = useState(null)
    const [userEmail, setUserEmail] = useState()

    function enviarEmail(event) {

        event.preventDefault()
        setUserEmail(email)
        console.log(userEmail)
    }


    function limparEmail() {

        setUserEmail(null)
    }

    return(

        <div>
            <h2>Cadastre o seu email:</h2>
            <form>
                <input
                    type="email"
                    placeholder="seu email"
                    onChange={(event) => setEmail(event.target.value)}
                />

                <GeneralButton
                    type="submit"
                    onClick={enviarEmail}
                    label="Enviar Email"
                />
            </form>

            {userEmail && (
                <div className="email--content">
                    <span>{userEmail}</span>
                    
                    <GeneralButton
                        label="Limpar"
                        onClick={limparEmail}
                    />
                </div>
            )}
        </div>
    )
}

export default IfRender