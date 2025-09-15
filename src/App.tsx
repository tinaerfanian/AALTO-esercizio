import React from 'react';
import "./Styles/App.css";
import HeaderComponent from './Components/Header_Component';
import logo from './Assets/Logo/aalto_it.png';
import FooterComponent from './Components/Footer_Component';
import BodyComponent from './Components/Body_Component';

function App() {
  return (
    <div className="App">
      <HeaderComponent logo={logo} altText='' />
      <BodyComponent />
      <FooterComponent />
    </div>
  );
}

export default App;
