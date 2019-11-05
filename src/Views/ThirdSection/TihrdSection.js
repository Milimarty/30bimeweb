import React, {Component} from 'react';
import style from "./ThirdSection.css";
import {Col, Row} from "reactstrap";
import bimeomer from '../../assets/img/life-insurance.svg'
import bimeEnginer from '../../assets/img/cogwheel.svg'
import car from '../../assets/img/car-insurance.svg'
import plane from '../../assets/img/safe-flight.svg'
import fire from '../../assets/img/insurance.svg'
import human from '../../assets/img/insurance_human.svg'


export default class ThirdSection extends Component {
    render() {
        return (
           <div className={style.thirdSectionContainer}>
                <Row className="justify-content-md-center" >
                    <Col>
                        <br/>
                        <br/>
                        <div className={style.title}>
                            درباره ما
                        </div>
                        <div>
                          <p className={style.description}>
                              بیمه های مسئولیت به طور مستقیم در تنظیم روابط اجتماعی افراد جامعه، شناخت افراد از حقوق و مسئولیتهای یکدیگر و تامین امنیت حرفه ای مشاغل و فعالیتها تاثیر گذار می باشد. بیمه‌های مهندسی برای تحت پوشش بیمه قرار دادن فعالیت مهندسین در رشته‌های گوناگون می‌باشد.


                          </p>
                        </div>
                    </Col>

                </Row>
           </div>
        );
    }
}

