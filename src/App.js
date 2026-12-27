import './App.css';
import { BrowserRouter, HashRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { Home } from './Pages/Home';
import { Kitchen } from './Pages/Kitchen';
import { Log } from './Pages/Log';
import { Menuview } from './Pages/Menuview';
import Seating from './Pages/Seating';
import { Layout } from './Layout';


function App() {


  return (
    <Router>
      <Routes>
        <Route element={<Layout/>}>
          <Route path='/' element={<Home/>}/>
          <Route path='/Kitchen' element={<Kitchen/>}/>
          <Route path='/Log' element={<Log/>}/>
          <Route path='/menuview' element={<Menuview/>}/>
          <Route path='/Seating' element={<Seating/>}/>
        </Route>

      </Routes>
    </Router>

  );
}

export default App;
