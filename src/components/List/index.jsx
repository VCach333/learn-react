import './style.css'

function List({ itens, title }) {

    return (
        <>
            <h3>
                Lista {title ? 
                        title && (
                            <>de {title}</>
                        )
                        :
                        (
                            <>sem título</>
                        )}
            </h3>

            {
                itens.length > 0 ?
                    itens.map((item, index) => (
                        <p key={index}>{item}</p>
                    ))
                :
                (
                    <p>Sem Itens</p>
                )
            }
        </>
    )
}

export default List