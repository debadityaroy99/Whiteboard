import { useState } from "react"

function App() {

  return (
    <div>
      <ToggleMessage></ToggleMessage>
      <ToggleMessage></ToggleMessage>
      <ToggleMessage></ToggleMessage>
    </div>
  )
}

function ToggleMessage(){
  let [isVisible,setIsVisible]=useState(true)

  function toggle(){
    setIsVisible(!isVisible)
  }

  return (
    <div>
      <button onClick={toggle}>
        Toggle Button
      </button>
        {isVisible && <div>This is a toggle message</div>}
    </div>
  )
}

export default App
