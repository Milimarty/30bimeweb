import React, {Component} from 'react';
import style from "./ThirdSection.css";
import {Col, Container, Row} from "reactstrap";
import bimeomer from '../../assets/img/life-insurance.svg'
import bimeEnginer from '../../assets/img/cogwheel.svg'
import car from '../../assets/img/car-insurance.svg'
import plane from '../../assets/img/safe-flight.svg'
import fire from '../../assets/img/insurance.svg'
import human from '../../assets/img/insurance_human.svg'
import CircleFly from "../../Components/CircleFly/CircleFly";


export default class ThirdSection extends Component {
    render() {
        return (
            <div className={style.thirdSectionContainer}>
                <Row className="justify-content-md-center">
                    <Col>
                        <br/>
                        <br/>
                        <div className={style.title}>
                            درباره ما
                        </div>
                        <div>
                            <p className={style.description}>
                                بیمه های مسئولیت به طور مستقیم در تنظیم روابط اجتماعی افراد جامعه، شناخت افراد از حقوق و
                                مسئولیتهای یکدیگر و تامین امنیت حرفه ای مشاغل و فعالیتها تاثیر گذار می باشد. بیمه‌های
                                مهندسی برای تحت پوشش بیمه قرار دادن فعالیت مهندسین در رشته‌های گوناگون می‌باشد.


                            </p>
                        </div>


                        <Container>
                        <Row  className="justify-content-md-center" >

                            <Col  xs={0} sm={0} md={6} lg={6} xl={6}>
                                <CircleFly time={500} width={"120px"} height={"120px"}  logo={human}/>
                            </Col>
                            <Col  xs={0} sm={0} md={6} lg={6} xl={6}>
                                <div style={{
                                    float:"right"
                                }}>

                                <CircleFly  time={1000} width={"150px"} height={"150px"}  logo={plane}/>
                                </div>
                            </Col>


                        </Row>
                        </Container>
                        <Row style={{
                            marginTop:"50px"
                        }} className="justify-content-md-center" >

                            <Col   xs={0} sm={0} md={6} lg={6} xl={6}>
                                <div style={{
                                    float:"left"
                                }}>
                                <CircleFly time={450} width={"180px"} height={"180px"}  logo={bimeomer}/>
                                </div>
                            </Col>
                            <Col  xs={0} sm={0} md={6} lg={6} xl={6}>

                                <CircleFly time={800} width={"120px"} height={"120px"}  logo={car}/>
                            </Col>


                        </Row>
                    </Col>

                </Row>
            </div>
        );
    }
}

