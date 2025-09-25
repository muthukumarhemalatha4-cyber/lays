import { useSelector, useDispatch } from "react-redux";
import { rabbitincrement, dogincrement, catdecrement, incrementByAmount } from '../Redux/CounterSlice';

const Counter=()=> {
  const data = useSelector((state) => state.rabbit)
  // console.log(data)
  const dispatch = useDispatch()
  return ( 
    <div>
      <h1>rabbit count :{data.rabbitcount}</h1> 
      <h1>dog count:{data.dogcount}</h1>
      <h1>cat count:{data.catcount}</h1>
        <button onClick={() => dispatch(rabbitincrement())}>rabbitincrement</button> 
        {/* <button onClick={() => dispatch(dogincrement())}>dogincrement</button> */}
        <button onClick={() => dispatch(catdecrement())}>catdecrement</button>
        <button onClick={()=> dispatch(incrementByAmount(20))}>incrementByAmount</button>
      </div>    
  )
}
export default Counter