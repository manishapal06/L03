import React, { useState } from 'react'

const App = () => {
  const [count, setCount] = useState(0)
  return (
    <>    <div>App</div>
    <button onClick={()=>setCount(count + 1) }>Increase</button>
    {count}
        <button onClick={()=>setCount(count - 1) }>Increase</button>

    </>
  )
}

export default App