function LiftStateGeter({name}) {

    return(

        <>
            {name && (

                <p>Olá, {name}, tudo bem?</p>
            )}
        </>
    )
}

export default LiftStateGeter