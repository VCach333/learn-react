import { useState } from 'react'
function LiftStatePage() {

    const [name, setName] = useState(null)
    
    return (
        
        <div className="lift-state--content">
            <LiftStateSeter setName={setName} />
            <LiftStateGeter name={name} />
        </div>
    )
}

export default LiftStatePage