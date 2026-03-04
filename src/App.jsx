import { Routes, Route } from "react-router-dom";
import Login from "./components/login/Login";
import Dashboard from "./components/dashboard/Dashboard";
import Audi from "./components/audi/Audi";
import Bmw from "./components/bmw/Bmw";
import Mercedes from "./components/mercedes/Mercedes";


const App = () => {
  return (
        <div>
        
         
      

        <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/mercedes" element={<Mercedes/>}/>
        <Route path="/audi" element={<Audi/>}/>
        <Route path="/bmw" element={<Bmw/>}/>
      
      </Routes>
        </div>
 
  );
};

export default App;