import './style.css'

export default function CardUser({ name, tel, age, func, pic }) {
    
    return(

        // <div id="cards-user--content">
            <div className="card-user--content">
                
                <div className="card">

                    <div className="card-image">
                        <img src={`/img/${pic}`} alt={name} width="100%" />
                    </div>

                    <div className="card-content">
                        <div className="card-content--top">
                            <p>{name}</p>
                        </div>

                        <div className="card-content--bottom">
                            <div className="chip">{tel}</div>
                            <div className="chip">{age} anos</div>
                            <div className="chip">{func}</div>
                        </div>
                    </div>

                    <div className="card-action">
                        <button>seguir</button>
                    </div>

                </div>

            </div>
        // </div>
    )
}