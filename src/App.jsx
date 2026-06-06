import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {NavLink, Route, BrowserRouter as Router, Routes} from 'react-router-dom'
import Frie from './component/Frie.jsx';
import Desert from './component/Desert.jsx';
import Burger from './component/Burger.jsx';
import Offer from './component/Offer.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Router>
      <div className='one'>
      <nav>
        <div className='two'>
        <NavLink className='three' to='/'>Offer</NavLink>
        <NavLink className='three' to='/burgers'>Burger</NavLink>
        <NavLink className='three' to='/fries'>Fries</NavLink>
        <NavLink className='three' to='/deserts'>Deserts</NavLink>
        </div>
      </nav>
      <Routes> 
        <Route path='/' element={<Offer />}/>
        <Route path='/burgers' element={<Burger />}/>
        <Route path='/fries' element={<Frie />}/>
        <Route path='/deserts' element={<Desert />}/>
      </Routes>
      </div>
     </Router>
    </>
  )
}

export default App
