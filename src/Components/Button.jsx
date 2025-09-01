import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from '../features/CounterSlice.js' 
// import styles from './Counter.module.css'
/**
 * A simple button component that displays a counter value and
 * allows you to increment or decrement it.
 *
 *  A React element representing the button.
 */
const Button = () => {
    const count = useSelector((state) =>
       
        state.counterReducer.value)
    const dispatch = useDispatch()
  return (
    <div>
      <button className='p-2 bg-blue-400 mx-4 ' onClick={() => dispatch(increment())}>+</button>
      <span>Hello{count}</span>
      <button className='p-2 bg-blue-400 mx-4 ' onClick={() => dispatch(decrement())}>-</button>
    </div>
  )
}

export default Button
