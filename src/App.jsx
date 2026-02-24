import React, { useState } from 'react'

const App = () => {

  const [count, setCount] = useState(10);

  const isIncrementDisabled = count >= 100;
  const isDecrementDisabled = count <= 10;


  const handleIncreament = () => {
    if (count < 100) {
      setCount(count + 10)
    }
  }

  const handleDecreament = () => {
    if (count > 10) {
      setCount(count - 10)
    }
  }

  return (
    <>
      <div className='container py-2'>
        <div className='max-w-xs mx-auto text-center'>
          
          <div className='block w-full py-1 px-4 text-black text-lg border-2 border-gray-500 rounded'>
            <p>{count}%</p>
          </div>
          <div className='py-2'>
            <button
              disabled={isDecrementDisabled}
              className='py-1 px-3 bg-red-500 rounded text-white mr-2 disabled:bg-gray-400'
              onClick={handleDecreament}
            >
              Decreament
            </button>
            <button
              disabled={isIncrementDisabled}
              className='py-1 px-3 bg-red-500 rounded text-white disabled:bg-gray-400'
              onClick={handleIncreament}
            >
              Increament
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App