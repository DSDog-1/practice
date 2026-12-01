import { useState } from 'react'

function App() {
  const [value, toggle] = useState(false)
  const [list, setList] = useState([1,2,3])
  const changeValue = () => {
    toggle(true)
  }
  const changeList = () => {
    setList([4,5,6])
  }
  return (
    <div>
      <h1>Hello React {list}</h1>
    </div>
  )
}

export default App