import { configureStore } from '@reduxjs/toolkit'
import  counterReducer  from "./CounterSlice"
import CartSlice from './Cartslice' 
export const Store = configureStore({
  reducer: {
    rabbit:counterReducer,
      cart:CartSlice,
  },

})
