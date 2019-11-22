import React, {Component} from 'react';
import style from './App.css';
import NavBar from "./Components/navbar/NavBar";
import {BrowserRouter} from "react-router-dom";
import FirstSection from "./Views/FirstSection/FirstSection";
import SecondSection from "./Views/SecondSection/SecondSection";
import ThirdSection from "./Views/ThirdSection/TihrdSection";
import CircleFly from "./Components/CircleFly/CircleFly";
import FourthSection from "./Views/FourthSection/FourthSection";
import MenuItem from "./Components/MenuItem/MenuItem";

class App extends Component {
    render() {
        return (
            <div>
                <BrowserRouter>
                    <FirstSection/>

                    <SecondSection/>

                    <ThirdSection/>


                    <br/>
                    <br/>
                    <br/>
                    <FourthSection/>
                </BrowserRouter>

            </div>
        );
    }
}

export default App;
