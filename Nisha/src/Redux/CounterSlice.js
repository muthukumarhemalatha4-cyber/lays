import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  rabbitcount: 20,
  catcount:20,
  dogcount:40,
}

export const counterSlice = createSlice({
  name: 'rabbit',
  initialState,
  reducers: {
    rabbitincrement: (state) => {
        state.rabbitcount+=10
        state.dogcount +=20
    },
    // dogincrement: (state) => {
    //      state.dogcount +=40
    //      state.catcount +=10
    // },
    catdecrement: (state) => {
      state.catcount -= 30
      state.rabbitcount -=10
    },
    incrementByAmount: (state, action) => {
      state.rabbitcount += action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { rabbitincrement,dogincrement, catdecrement, incrementByAmount } = counterSlice.actions

export default counterSlice.reducer