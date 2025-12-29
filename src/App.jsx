
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './Layout/Layout'
import Hero from './pages/Hero/Hero';
import About from './pages/About/About';
import Skills from './pages/Skills/Skills';
import Projects from './pages/Projects/Projects';
import Contact from './pages/Contact/Contact';
import ProjectDetails from './pages/ProjectDetails/ProjectDetails';



function App() {

  return (
   

    <Routes>
      <Route path='/' element={<Layout />}>

        <Route index element={<Hero />} />
        <Route path='about' element={<About />} />
        <Route path='skills' element={<Skills />} />
        <Route path='projects' element={<Projects />} />
        <Route path="projects/:id" element={<ProjectDetails />} />

        <Route path='contact' element={<Contact />} />
      </Route>


    </Routes>


  )
}

export default App
