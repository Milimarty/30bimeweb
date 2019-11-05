import React, {Component} from 'react';
import style from "./FirstSection.css";
import NavBar from "../../Components/navbar/NavBar";
import ReactDOM from "react-dom";


export default class FirstSection extends Component {



    render() {
        return (

            <div className={style.firstSection}>
                <div style={{
                    width: '100%',
                    height:'20%'
                }}>
                    <NavBar/>
                </div>

                <div className={style.textContainer}>
                    <div style={{
                        fontSize: '20px',
                        margin: 'auto',
                        background: "transparent",
                        padding: '20px',
                        fontWeight: 'bold',
                        color: 'white',
                        textAlignment: "right"
                    }}>
                        چیست؟ cmr سامانه صودر آنلاین
                    </div>

                    <div style={{
                        fontSize: '18px',
                        margin: 'auto',
                        background: "transparent",
                        padding: '10px',
                        color: 'white',
                        textAlignment: "right"
                    }}>

                        این سامانه طراحی شده توسط تیم خبر و از اعضای کل گنده کار آرفرین و کدر های تاپ جهان !!!
                    </div>
                </div>
            </div>
        );
    }


}

