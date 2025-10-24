
import './App.css';

import Navbar from './components/Navbar';
import Counter from './components/Counter';
import ColorChanger from './components/ColorChanger';
import CourseCatalog from './components/CourseCatalog';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import UserForm from './components/UserForm';
function App() {
//   return (
//     <>
//     <div className="colorchanger">
//  <ColorChanger/>
//     </div>
//     <div className="counter">
//       <Counter/>
//     </div>
  
//    <div className="catalog">
//     <CourseCatalog/>
//    </div>
//     </>
//   );
// return (
//     <Router>
//       <div style={{ textAlign: 'center' }}>
       

        

//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/counter" element={<Counter />} />
//           <Route path="/catalog" element={<CourseCatalog />} />
//         </Routes>
//       </div>
//     </Router>
//   );
return(
<>
<UserForm/>
</>
);
}

export default App;

