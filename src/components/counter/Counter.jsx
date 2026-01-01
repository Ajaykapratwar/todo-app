import { useState } from 'react'
import './Counter.css'
import CounterButton from './CounterButton'

export default function Counter() {
    const [count, setCount] = useState(0)

    function incrementCounterParentFunction(by) {
        setCount(count + by)
    }

    function decrementCounterParentFunction(by) {
        setCount(count - by)
    }

    function resetCounter() {
        setCount(0)
    }

    return (
        <div className="Counter">
            <span className='totalCount'>{count}</span>
            <CounterButton by={1} 
                incrementMethod={incrementCounterParentFunction}
                decremetnMethod={decrementCounterParentFunction}/>
            <CounterButton by={2} 
                incrementMethod={incrementCounterParentFunction}
                decremetnMethod={decrementCounterParentFunction}/>
            <CounterButton by={5} 
                incrementMethod={incrementCounterParentFunction}
                decremetnMethod={decrementCounterParentFunction}/>
            <button className='resetButton'
                onClick={resetCounter}
                >Reset</button>
        </div>
    )
}