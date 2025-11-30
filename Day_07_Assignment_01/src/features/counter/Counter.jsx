import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment, decrementByAmount, incrementByAmount, multiplyByAmount, divideByAmount, reset } from './counterSlice'

export function Counter() {
    const count = useSelector((state) => state.counter.value)
    const dispatch = useDispatch()
    const [Decrement, setDecrement] = React.useState('')
    const [Increment, setIncrement] = React.useState('')
    const [Multiply, setMultiply] = React.useState('')
    const [Divide, setDivide] = React.useState('')

    return (
<>
        <div>
            <h4>The Count is {count}</h4>
            <div>
                <div className='box'>
                    <input type="number" value={Decrement} onChange={(e) => setDecrement(e.target.value)} />
                    <button onClick={() => dispatch(decrementByAmount(Number(Decrement) || 0))}>
                        Decrement By Amount
                    </button>
                    <button
                        aria-label="Decrement value"
                        onClick={() => dispatch(decrement())}
                    >
                        -
                    </button>
                    <span style={{ margin: '2px', padding: '5px 25px', border: '2px solid #f3ededff', borderRadius: '5px' }}>{count}</span>
                    <button
                        aria-label="Increment value"
                        onClick={() => dispatch(increment())}
                    >
                        +
                    </button>
                    <input type="number" value={Increment} onChange={(e) => setIncrement(e.target.value)} />
                    <button onClick={() => dispatch(incrementByAmount(Number(Increment) || 0))}>
                        Increment By Amount
                    </button>
                </div>
                            </div>
                            
        </div>
        <div className="box1">

                    <input type="number" value={Multiply} onChange={(e) => setMultiply(e.target.value)} />
                    <button onClick={() => dispatch(multiplyByAmount(Number(Multiply) || 1))}>
                        Multiply Amount
                    </button>
                </div>
                <div className='box2'>
                    <input type="number" value={Divide} onChange={(e) => setDivide(e.target.value)} />
                    <button onClick={() => dispatch(divideByAmount(Number(Divide) || 1))}>
                        Divide Amount
                    </button>
                </div>
                <button onClick={() => dispatch(reset())}>
                    Reset Counter
                </button>
</>
    )
}