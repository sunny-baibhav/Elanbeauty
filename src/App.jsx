
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './common/Layout'
import Home from './pages/Home'
import Aboutus from './pages/Aboutus'
import Gallery from './pages/Gallery'
import Services from './pages/Services'
import Policy from './pages/Policy'
import Contactus from './pages/Contactus'
import SocialMedia from './pages/SocialMedia'
import Blog from './pages/Blog'

function App() {
 

  return (
    <>
     <Routes>
      <Route  element={<Layout/>}>
      <Route path='/' element={<Home/>}/>
      <Route path='/aboutus' element={<Aboutus/>}/>
      <Route path='/our-services' element={<Services/>}/>
      <Route path='/gallery' element={<Gallery/>}/>
      <Route path='/our-policy' element={<Policy/>}/>
      <Route path='/blog' element={<Blog/>}/>
      <Route path='/contact-us' element={<Contactus/>}/>
    
      </Route>
      <Route path='/social-media' element={<SocialMedia/>}/>
     </Routes>
    </>
  )
}

export default App
