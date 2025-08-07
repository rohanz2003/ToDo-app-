 import React from 'react';
 import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
 import Header from './components/Header';
 import Footer from './components/Footer';
 import Home from './components/Home';
 import ToDo from './components/ToDo';
 import About from './components/About';
 import styled from 'styled-components';
 function App() {
  return (
    <Router>
      <Header />
      <Main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/todo" element={<ToDo />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Main>
      <Footer />
    </Router>
  );
 }
 const Main = styled.main`
  padding: 2rem;
  min-height: calc(100vh - 160px); // creating layouts where you want an element to fill the 
remaining space of the viewport after accounting for fixed elements like headers or footers 
that take up 160 pixels in height.
 `;
 export default App;