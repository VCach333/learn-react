import GeneralInput from "../GeneralInput"

function LiftStateSeter({setName}) {

    return(
        <div>
            <GeneralInput
                type="text"
                placeholder="seu nome"
                onChange={(event) => setName(event.target.value)}
            />
        </div>
    )
}

export default LiftStateSeter