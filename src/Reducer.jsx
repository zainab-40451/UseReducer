import React from 'react'
import { useReducer } from 'react'
function Reducer() {
    const [variable,dispetch]=useReducer(reducer,{count:0})
    function reducer(variable,action){
switch(action.type){
case "increament":
return  { count : variable.count +1}
case "decreament" :
return {count: variable.count -1}
case "reset" :
return {count:0}
default:
    return variable;
        }
    }
  return (
    <div>Reducer
        <h4>{variable.count}</h4>
 <button onClick={()=> dispetch({type:"increament"})}>+</button>
 <button onClick={()=> dispetch({type:"decreament"})}>-</button>
 <button onClick={()=> dispetch({type:"reset"})}>reset</button>
    </div>

    
  )
}

export default Reducer