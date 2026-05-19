import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Header from './components/Header/header'
import Nav from './components/Nav/nav'


import Home from './Pages/Home/home'
import Characters from './Pages/Characters/characters'
import Species from './Pages/Species/species'
import Error from './Pages/Error/error'
import Footer from './Components/Footer/footer' 

function App() {
    return (
        <Router>
            <Header />
            <Nav />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/characters" element={<Characters />} />
                <Route path="/species" element={<Species />} />
                <Route path="*" element={<Error />} />
            </Routes>
            <Footer />          
        </Router>
    )
}

export default App