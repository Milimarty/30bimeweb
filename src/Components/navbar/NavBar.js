import React, { Component } from 'react';
import style from  './NavBar.css';
import logo from '../../assets/img/logo.svg'
import {Link} from "react-router-dom";
import ReactDOM from 'react-dom';

export  default  class NavBar extends Component {
    state ={
        headerOffset: null,
        pageYOffset: window.pageYOffset
    };
    render() {
        return (
            <header  className={this.state.pageYOffset > this.state.headerOffset? style.sticky :''}>
                <div  className={style.container}>
                    <img src={logo} alt={"30bime-logo"} className={style.logo}/>
                    <nav>
                        <ul>
                            <li><Link to={'#'}>تماس با ما</Link></li>
                            <li><Link to={'#'}>درباره ما</Link></li>
                            <li><Link to={'#'}>cmr سامانه صدرو آنلاین</Link></li>
                        </ul>
                    </nav>
                </div>
            </header>
        );
    }


    componentWillUnmount() {
        window.removeEventListener('scroll', this.handleScroll);
    };

    handleScroll = (event) => {

        let offset = ReactDOM.findDOMNode(this)
            .getBoundingClientRect();
        if(offset.y!==0)
        {
            this.setState({headerOffset:offset.y});
        }else if(window.pageYOffset===0){
            this.setState({headerOffset:0});
        }

    };
    componentDidMount() {
        window.addEventListener('scroll', this.handleScroll);
    }

}

