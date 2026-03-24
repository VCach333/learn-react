import { useState } from 'react'

import LiftStateSeter from '../../components/LiftStateSeter'
import LiftStateGeter from '../../components/LiftStateGeter'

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