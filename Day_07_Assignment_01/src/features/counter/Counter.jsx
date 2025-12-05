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
            <div className='container'>
                <h3>The Count is: ({count})</h3>
                <div>
                    <div className='box'>
                        <input type="number" placeholder='Enter the Number' value={Decrement} onChange={(e) => setDecrement(e.target.value)} />
                        <button onClick={() => dispatch(decrementByAmount(Number(Decrement) || 0))}>
                            Decrement By Amount
                        </button>
                        <button
                            aria-label="Decrement value"
                            onClick={() => dispatch(decrement())}
                            style={{ padding: '2px 30px' }}
                        >
                            -
                        </button>
                        <span style={{ margin: '2px', padding: '5px 25px', justifyContent: 'center', textAlign: 'center', border: '2px solid #f3ededff', borderRadius: '5px' }}>{count}</span>
                        <button
                            aria-label="Increment value"
                            onClick={() => dispatch(increment())}
                            style={{ padding: '2px 30px' }}
                        >
                            +
                        </button>
                        <input type="number" placeholder='Enter the Number' value={Increment} onChange={(e) => setIncrement(e.target.value)} />
                        <button onClick={() => dispatch(incrementByAmount(Number(Increment) || 0))}>
                            Increment By Amount
                        </button>
                        <div className="box">

                            <input type="number" placeholder='Enter the Number' value={Multiply} onChange={(e) => setMultiply(e.target.value)} />
                            <button onClick={() => dispatch(multiplyByAmount(Number(Multiply) || 1))}>
                                Multiply Amount
                            </button>

                            <input type="number" placeholder='Enter the Number' value={Divide} onChange={(e) => setDivide(e.target.value)} />
                            <button onClick={() => dispatch(divideByAmount(Number(Divide) || 1))}>
                                Divide Amount
                            </button>
                        </div>
                    </div>
                </div>

                <button onClick={() => dispatch(reset())}>
                    Reset Counter
                </button>

            </div>
        </>
    )
}