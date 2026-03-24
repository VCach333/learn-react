function LiftStateSeter({setName}) {

    return(
        <div>
            <input type="text" placeholder="seu nome" onChange={(event) => setName(event.target.value)} />
        </div>
    )
}

export default LiftStateSeter