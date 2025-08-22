import React,{useEffect} from 'react';
import { Box } from '@mui/material';
import Home from './Components/Home';
import VedioplayingCom from './Components/VedioplayingCom';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import './App.css';
import MyYoutube from './Components/MyYoutube';
import LatestYoutube from './Components/LatestYoutube';



function App() {
  return (
    <Box>
      <BrowserRouter>
        <Routes>
         <Route path="/" element={ <Home/>}/>
         <Route path="/Vedios/:id" element={ <VedioplayingCom/>}/>
         <Route path="/Youtube" element={<MyYoutube/>}/>
         <Route path="/U" element={<LatestYoutube/>}/>
        </Routes>
        </BrowserRouter>
    </Box>
  );
}

export default App;
