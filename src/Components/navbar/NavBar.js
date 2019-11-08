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
    contactUs = ()=>{
        window.scrollTo({
            top: 1000000,
            left: 0,
            behavior: 'smooth'
        });
    };
    aboutUs = ()=>{
        window.scrollTo({
            top: 1600,
            left: 0,
            behavior: 'smooth'
        });
    };
    home = ()=>{
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        });
    };
    render() {
        return (
            <header  className={this.state.pageYOffset > this.state.headerOffset? style.sticky :''}>
                <div  className={style.container}>
                    <img onClick={this.home} src={logo} alt={"30bime-logo"} className={style.logo}/>
                    <nav>
                        <ul>
                            <li><Link onClick={this.contactUs} to={'#'}>تماس با ما</Link></li>
                            <li><Link onClick={this.aboutUs} to={'#'}>درباره ما</Link></li>
                            <li>
                                <a  href="http://p.30bime.ir/panel">  cmr سامانه صدرو آنلاین</a>
                            </li>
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

