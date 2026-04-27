import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Home from './components/pages/Home'
import DashBoardLayout from './components/layouts/DashBoardLayout'
import Performance from './components/dashboard/Performance'
import Skills from './components/dashboard/skills'
import { Toaster } from 'sonner';
import NotFound from './components/pages/NotFound'
import Tags from './components/dashboard/Tags'

function App() {

  return (
    <Router>
      <Toaster
        position="top-right"
        richColors
        closeButton
        duration={2500}        // แสดงสั้นๆ แล้วหายเอง
      />
      <Routes>
        <Route path='/' element={<Home />} />

          <Route element={<DashBoardLayout />}>
            <Route path='skills' element={<Skills />} />
            <Route path='performance' element={<Performance />} />
            <Route path='tags' element={<Tags />} />
          </Route>
        
        {/* ⚠️ ต้องอยู่ล่างสุดเสมอ */}
        <Route path='*' element={<NotFound />} />
      </Routes>
    </Router>
  )
}

export default App
