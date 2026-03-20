import './style.css'

function GeneralButton({ type, label, onClick, className }) {

    return (
        <>
            <button
                type={type}
                onClick={onClick}
                className={className}
            >
                {label}
            </button>
        </>
    )
}

GeneralButton.defaultProps = {
    type: 'button',
    className: '',
    onClick: ''
}

export default GeneralButton