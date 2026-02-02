import {useState} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {BrowserRouter, Routes, Route, Link} from 'react-router-dom';
import './App.css'
import Header from './Header'
import BgMain from './BgMain'
import OurTeam from './OurTeam'
import {TeamUnited} from './ourteam.styled'
import OurClients from './OurClients'
import Benefits from './Benefits'
import Tasks from './Tasks'
import Footer from './Footer'
import ModalWindow from './ModalWindow'
import {ALogo} from "./header.styled.js";
import Portfolio from "./Portfolio.jsx";
function App() {
    const [count, setCount] = useState(0)

    return (
            // <BrowserRouter>
            //     <Header>
            //         <Link to="/"><ALogo/></Link>
            //
            //     </Header>
            //     <BgMain></BgMain>
            //     <Benefits></Benefits>
            //     <Tasks></Tasks>
            //     <TeamUnited>
            //         <OurTeam></OurTeam>
            //     </TeamUnited>
            //     <OurClients></OurClients>
            //     <Footer></Footer>
            //     {/*<ModalWindow></ModalWindow>*/}
            // </BrowserRouter>
        <>
                <Header></Header>
            <Portfolio></Portfolio>
        </>

    )
}

export default App
