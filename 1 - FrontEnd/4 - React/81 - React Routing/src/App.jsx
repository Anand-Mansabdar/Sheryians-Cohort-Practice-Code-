import { Route, Routes } from 'react-router-dom' 
import Nav from './Components/Nav'
import Mainroutes from './routes/Mainroutes'

const App = () => {
  return (
    <div className='h-screen bg-grey-200 text-orange-700 w-screen m-auto p-5'>

      <Nav />
      <Mainroutes />
    </div>
  )
}

export default App
App