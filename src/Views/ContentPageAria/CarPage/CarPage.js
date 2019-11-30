import React, {Component} from "react";
import ContentPage from "../../Pages/ContentPage";
import wallpaper from "../../../assets/img/car_incurance.jpg"
export default class CarPage extends Component {

    render() {
        return (
            <ContentPage  imageCover={wallpaper}  headerTitle={"بیمه اتوموبیل"} >
            </ContentPage>

        )
    }
}