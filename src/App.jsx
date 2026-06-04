import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import { CourseProvider } from './context/CoursesContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import CourseDetails from './pages/CourseDetails';
function App() {
  

  return (
    <>
      <CourseProvider>
        <BrowserRouter>
        <Routes>
          <Route element={<Layout/>}>
              <Route path="/" element={<Home />} />
              <Route path="login" element={<Login/>}/>
              <Route path="signup" element={<Signup/>}/>
              <Route path="course/:id" element={<CourseDetails />} />
          </Route>
        </Routes>
        </BrowserRouter>
      </CourseProvider>
    </>
  )
}

export default App;
