import React from 'react'

const App = () => {

  const handleClick = () => {
    alert('Button clicked!')
  }

  const handleParamClick = (msg) => {
    alert(msg);
  }

  // const wrapperHandler = () => {
  //   handleParamClick("Andheri raat me, diya tere haath me")
  // }

  return (
    <>
      <div>
        <h1>{5+5}</h1>
        <h1>My React App</h1>
      </div>

      <div>
        <button onClick={handleClick}>Click me</button>
        <br /> <br />
        <button onClick={() => handleParamClick('Bujh gaye diye...')}>Click(params)</button>
      </div>
    </>
  )
}

export default App