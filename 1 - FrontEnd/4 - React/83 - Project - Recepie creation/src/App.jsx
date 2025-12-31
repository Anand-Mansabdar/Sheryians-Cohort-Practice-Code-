import { Route, Routes } from 'react-router-dom' 
import Mainroutes from './routes/Mainroutes'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div className='min-h-screen w-screen font-medium bg-neutral-600 text-blue-50'>


      <Navbar />
      <Mainroutes />

    </div>
  )
}

export default App