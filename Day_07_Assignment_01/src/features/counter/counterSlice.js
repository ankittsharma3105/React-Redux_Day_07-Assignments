import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: 0,
}

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1
    },
    decrement: (state) => {
      state.value -= 1
    },
    decrementByAmount: (state, action) => {
      state.value -= action.payload
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload
    },
    multiplyByAmount: (state, action) => {
      state.value *= action.payload
    },
    divideByAmount: (state, action) => {
      state.value /= action.payload
    },
    reset: (state) => {
        state.value = initialState.value;
    },
  },
})

// Action creators are generated for each case reducer function
export const { increment, decrement,  decrementByAmount, incrementByAmount, multiplyByAmount, divideByAmount, reset } = counterSlice.actions

export default counterSlice.reducer