import { Outlet } from 'react-router'
import './App.css'
import Nav from './Component/Nav'
import Footer from './Component/Footer'

function App() {
  

  return (
    <div>
      <div className=''>
        <Nav></Nav>
      </div>
        <div className='mt-25 min-h-60'>
          <Outlet></Outlet>
        </div>
        
        <Footer></Footer>
    </div>
  )
}

export default App
