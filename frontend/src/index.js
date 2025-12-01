import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
// import Register from './Components/Register';
// import Login from './Components/Login';
// import { First } from './Components/First';
// import Javascript from './Components/Javascript';
// import Counter from './Components/Counter';
import Main from './Components/Main';  
// import Home from './Components/Home';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    {/* <First/> */}
    {/* <Javascript/> */}
    {/* <Counter/> */}
    {/* <Register/> */}
    {/* <Login/> */}
    {/* <Home/> */}   
    <Main />        
  </React.StrictMode>
);

reportWebVitals();
