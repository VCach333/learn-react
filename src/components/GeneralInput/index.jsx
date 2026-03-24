import './style.css'

function GeneralInput({type, placeholder, onChange}) {

    return(
        <input type={type} placeholder={placeholder} onChange={onChange} />
    )
}

export default GeneralInput