import React, {Component} from 'react';
import style from './App.css';
import NavBar from "./Components/navbar/NavBar";
import {BrowserRouter, Redirect, Route} from "react-router-dom";
import FirstSection from "./Views/MainPageAria/FirstSection/FirstSection";
import SecondSection from "./Views/MainPageAria/SecondSection/SecondSection";
import ThirdSection from "./Views/MainPageAria/ThirdSection/TihrdSection";
import FourthSection from "./Views/MainPageAria/FourthSection/FourthSection";
import MainPage from "./Views/MainPageAria/MainPage/MainPage";
import CarPage from "./Views/ContentPageAria/CarPage/CarPage";
import ManagerPage from "./Views/ContentPageAria/ManagerPage/ManagerPage";
import OverviewPage from "./Views/ContentPageAria/OverviewPage/OverviewPage";

class App extends Component {
    render() {
        return (
            <div>
                <BrowserRouter>
                    <Route exact path="/panel" render={() => {
                        return( <head>
                            <meta http-equiv = "refresh" content = "2; url = https://p.30bime.ir/login/" />
                        </head>)
                    }}/>
                    <Route exact path="/" render={() => {
                        return(<MainPage/>)
                    }}/>

                    <Route exact path="/car-insurance" render={() => {
                        return(<CarPage/>)
                    }}/>
                    <Route exact path="/managers" render={() => {
                        return(<ManagerPage/>)
                    }}/>
                    <Route exact path="/overview" render={() => {
                        return(<OverviewPage/>)
                    }}/>

                </BrowserRouter>

            </div>
        );
    }
}

export default App;
