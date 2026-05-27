import React from 'react';
import Header from './components/Header/Header';
import Main from './components/Main/Main';
import About from './components/About/About';
import Temario from './components/Temario/Temario';
import Footer from './components/Footer/Footer';
import './index.css'; 

function App() {
  return (
    <>
      <Header />
      <Main />
      <About />
      <Temario />
      <Footer />
    </>
  );
}

export default App;