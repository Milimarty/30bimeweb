import React, { Component } from 'react';
import style from  './NavBar.css';
import logo from '../../assets/img/logo.svg'

export  default  class NavBar extends Component {
    render() {
        return (
            <header>
                <div className={style.container}>
                    <img src={logo} alt={"30bime-logo"} className={style.logo}/>
                    <nav>
                        <ul>
                            <li><Link></Link></li>
                        </ul>
                    </nav>
                </div>
            </header>
        );
    }
}

