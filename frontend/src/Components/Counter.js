import React, { useState } from 'react'

const Counter = () => {
    const [data,setData]=useState(0);
    console.log(data)

const Inc = () => {
setData(data*2)
}

const dec = () => {
setData(data-1)
}

    
  return (
    <div><center><h1>Count :{data}</h1><br></br>
    <button onClick={Inc}>increment</button>
    <button onClick={dec}>decrement</button></center>
    </div>
    
  )
  
}

export default Counter