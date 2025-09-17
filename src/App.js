// import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Alert from './components/Alert'

// import About from './components/About';
import TextForm from './components/TextForm';
import React, { useState } from 'react';
// import {
//   BrowserRouter as Router,
//   Switch,
//   Route,
//   Link
// } from "react-router-dom";


function App() {
  const[mode , setmode] = useState("light")
   const[alert , setAlert] = useState(null)

   const showAlert = (message,type) =>{
      setAlert({
        msg: message,
        type: type
      })
      setTimeout(() => {
        setAlert(null);
      }, 2000);
   }


  const toggleMode = () => {
    if(mode == "light"){
      setmode ("dark")
      document.body.style.backgroundColor = "gray"
      showAlert("Dark mode has been enabled","success")
      document.title = 'TextUtils - Dark Mode';
  }
    else {
    setmode ("light")
    document.body.style.backgroundColor = "white"
    showAlert("Light mode has been enabled","success")
    document.title = 'TextUtils - Light Mode';
  }
}
  return (
    <>
    {/* <Router> */}
      <Navbar title = "TextUtils" aboutText = "About TextUtils" mode = {mode} toggleMode = {toggleMode}/>
      <Alert alert = {alert}/>
      <div className="container my-3">
      {/* <Switch> */}
          {/* <Route path="/about">
            <About />
          </Route> */}
          {/* <Route path="/"> */}
          <TextForm showAlert = {showAlert}heading = "Enter Your Text To analyze below" mode = {mode}/>
          {/* </Route>
      </Switch> */}
      </div>
      {/* </Router> */}
    </>
  );
}

export default App;
