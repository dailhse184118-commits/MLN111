import { BrowserRouter, Routes, Route } from "react-router-dom"
import Vande from "./pages/Vande"
import Nhanxet from "./pages/Nhanxet"
import Hompage from "./pages/Hompage"
import Lyluan from "./pages/Lyluan"
import Vandung from "./pages/Vandung"
import Tacdong from "./pages/Tacdong"
import Intro from "./pages/Intro"
import ReadySetGo from "./components/ReadySetGo"
function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path='datvande' element={<Vande />} />
        <Route path='nhanxet' element={<Nhanxet />} />
        <Route path='lyluan' element={<Lyluan />} />
        <Route path="vandung" element={<Vandung />} />
        <Route path="tacdong" element={<Tacdong />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
