import { useState } from 'react'
import './App.css'
import Response from './Response'
import List from './List'
import Footerfile from './Footerfile'
import Registerpage from './Registerpage'
import Sectionfile from './Sectionfile';
import About from './About'
function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
     <Registerpage />
          </div>
  );
}

export default App;
