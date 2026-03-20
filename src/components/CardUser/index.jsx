import './style.css'

import GeneralButton from '../GeneralButton'
import PropTypes from 'prop-types'

function CardUser({ name, tel, age, func, pic }) {

    return (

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
                    <GeneralButton
                        label='seguir'
                    />
                </div>

            </div>

        </div>
    )
}

CardUser.propTypes = {
    name: PropTypes.string.isRequired,
    tel: PropTypes.string,
    age: PropTypes.number.isRequired,
    func: PropTypes.string,
    pic: PropTypes.string,
}

CardUser.defaultProps = {
    name: 'Funcionário',
    tel: '923100100',
    age: 18,
    pic: 'avatar.png',
}

export default CardUser