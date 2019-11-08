import React, {Component} from 'react';
import style from "./FourthSection.css";
import {Col, Container, Row} from "reactstrap";

import email from '../../assets/img/email.svg'
import phoneLogo from '../../assets/img/phone.svg'
import instagram from '../../assets/img/instagram.svg'
import whatsapp from '../../assets/img/whatsapp.svg'


export default class ThirdSection extends Component {
    render() {
        return (
            <div className={style.fourthSectionContainer}>
                <Container>
                    <Row className="justify-content-md-center">

                        <Col style={{

                            paddingTop: "20px",
                            paddingBottom: "20px",
                            paddingRight: "100px",

                        }} xs={3} sm={3} md={6} lg={6} xl={6}>
                            <div className={style.firstRectangle}>

                                <Container>

                                    <Row style={{
                                        marginTop: "20px"
                                    }}>
                                        <Col md={4} xl={4} lg={4} sm={4} xs={4}>
                                            <div
                                                className={style.rectangleLogoContainer}
                                            >
                                                <img
                                                    className={style.rectangleLogos}
                                                    src={email}/>
                                            </div>

                                        </Col>
                                        <Col md={8} xl={8} lg={8} sm={8} xs={8}>
                                            <Row>
                                                <Col xl={12} sm={12} lg={12} md={12} xs={12}>
                                                    <div className={style.titleLogo}
                                                    >
                                                        ایمیل
                                                    </div>
                                                </Col>
                                                <Col xl={12} sm={12} lg={12} md={12} xs={12}>
                                                    <div
                                                        className={style.email}
                                                    >
                                                        <a  href="mailto: milimarty.mm@gmail.com"> milimarty.mm@gmail.com</a>

                                                    </div>
                                                </Col>
                                            </Row>


                                        </Col>


                                    </Row>
                                </Container>
                            </div>
                        </Col>
                        <Col
                            style={{

                                paddingTop: "20px",
                                paddingBottom: "20px",
                                paddingRight: "100px",

                            }}
                            xs={0} sm={0} md={6} lg={6} xl={6}>
                            <div className={style.secondRectangle}>
                                <Container>

                                    <Row style={{
                                        marginTop: "20px"
                                    }}>
                                        <Col md={4} xl={4} lg={4} sm={4} xs={4}>
                                            <div
                                                className={style.rectangleLogoContainer}
                                            >
                                                <img
                                                    className={style.rectangleLogos}
                                                    src={phoneLogo}/>
                                            </div>

                                        </Col>
                                        <Col md={8} xl={8} lg={8} sm={8} xs={8}>
                                            <Row>
                                                <Col xl={12} sm={12} lg={12} md={12} xs={12}>
                                                    <div className={style.titleLogo}>
                                                        تلفن
                                                    </div>
                                                </Col>
                                                <Col xl={12} sm={12} lg={12} md={12} xs={12}>
                                                    <div className={style.phn}>
                                                        <a  href="tel:0443-333-3333">  0443-333-3333</a>

                                                    </div>
                                                </Col>
                                            </Row>


                                        </Col>


                                    </Row>
                                </Container>

                            </div>
                        </Col>


                    </Row>
                    <Row>
                        <Col>
                            <div
                                style={{
                                    height: "70px"
                                }}
                            >

                            </div>
                        </Col>

                    </Row>
                    <Container>
                        <Row className={"justify-content-md-center"}>
                            <Col
                                style={{
                                    float: "right"
                                }}
                                md={4}
                                ms={4}
                                lg={4}
                                xs={4}
                                xl={4}
                            >

                                <Row>
                                    <Col md={6} xl={6} lg={6} sm={6} xs={6}>
                                        <div
                                            className={style.logoSocialContainer}
                                        >
                                            <img
                                                className={style.logoSocial}
                                                src={instagram}/>
                                        </div>

                                    </Col>
                                    <Col
                                        style={{
                                            marginTop: "20px"
                                        }}
                                        md={6} xl={6} lg={6} sm={6} xs={6}>
                                        <Row>

                                            <Col xl={12} sm={12} lg={12} md={12} xs={12}>
                                                <div
                                                    className={style.socialContainer}
                                                >
                                                    <a  href="https://www.instagram.com/_milimarty/">  Instagram</a>


                                                </div>
                                            </Col>
                                        </Row>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col
                                        md={6} xl={6} lg={6} sm={6} xs={6}>
                                        <div
                                            className={style.logoSocialContainer}
                                        >
                                            <img
                                                className={style.logoSocial}
                                                src={whatsapp}/>
                                        </div>
                                    </Col>
                                    <Col
                                        style={{
                                            marginTop: "20px"
                                        }}
                                        md={6} xl={6} lg={6} sm={6} xs={6}>
                                        <Row>
                                            <Col xl={12} sm={12} lg={12} md={12} xs={12}>
                                                <div
                                                    className={style.socialContainer}
                                                >
                                                    <a href="whatsapp://send?abid=000-00-000&text=سلام">WhatsApp</a>

                                                </div>
                                            </Col>
                                        </Row>
                                    </Col>
                                </Row>
                            </Col>
                            <Col
                                md={1}
                                ms={1}
                                lg={1}
                                xs={1}
                                xl={1}
                            >
                                <div
                                    className={style.lineDiv}>
                                </div>

                            </Col>

                            <Col
                                md={4}
                                ms={4}
                                lg={4}
                                xs={4}
                                xl={4}
                            >
                                <Container>

                                    <Row style={{
                                        marginTop: "20px"
                                    }}>


                                        <Col xl={12} sm={12} lg={12} md={12} xs={12}>
                                            <div style={{
                                                textAlign: "right",
                                                color: "white",
                                                fontSize: "20px",
                                                fontWeight: "Bold",
                                                paddingRight: "25px",
                                            }}>
                                                آدرس دفتر مرکزی
                                            </div>
                                        </Col>
                                        <Col xl={12} sm={12} lg={12} md={12} xs={12}>
                                            <div style={{
                                                textAlign: "right",
                                                paddingTop: "10px",
                                                color: "white",
                                                fontSize: "20px",
                                                fontWeight: "Bold",
                                                paddingRight: "25px",
                                            }}>

                                                آرژانتین
                                            </div>
                                        </Col>


                                    </Row>
                                </Container>
                            </Col>


                        </Row>
                        <Row className="justify-content-md-center">
                            <Col>
                                <div
                                    className={style.willowSection}
                                >
                                    <a  href="http://willow-team.com">  created BY LOVE in WilloW-Team</a>

                                </div>
                            </Col>
                        </Row>

                    </Container>
                </Container>
            </div>
        );
    }
}

