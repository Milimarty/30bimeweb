import React, {Component} from 'react'
import FirstSection from "../FirstSection/FirstSection";
import SecondSection from "../SecondSection/SecondSection";
import ThirdSection from "../ThirdSection/TihrdSection";
import FourthSection from "../FourthSection/FourthSection";
import {BrowserRouter} from "react-router-dom";

export default class MainPage extends Component {

    render() {

        return (
            <div>
                <FirstSection/>

                <SecondSection/>

                <ThirdSection/>


                <br/>
                <br/>
                <br/>
                <FourthSection/>

            </div>
        )
    }


}