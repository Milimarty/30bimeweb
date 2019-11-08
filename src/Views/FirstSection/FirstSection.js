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
                    height: '20%'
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
                        textAlignment: "right",
                        direction:"rtl"
                    }}>

                        سامانه صدور آنلاین cmr جهت راحتی شرکت های حمل نقل طراحی که توسط این سامانه می توان به صورت
                        آنلاین cmr خود را صادر و رهگیری کنید
                    </div>
                </div>
            </div>
        );
    }


}

