import * as React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.min.css';
import 'swiper/swiper.min.css';
import 'swiper/components/pagination/pagination.min.css';
import SwiperCore, { Navigation, Pagination } from 'swiper';

import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.js";
import * as $ from 'jquery';

import '../assets/css/stylesBannerSlider.css';

SwiperCore.use([Navigation,Pagination]);


export const SwipperSlider = (): JSX.Element => {
  return (
    <div id="bannerWP">
    ${$.fn.jquery}
    <Swiper
      navigation={true}
      spaceBetween={50}
      slidesPerView={"auto"}      
      loop={true}
      pagination={{
        clickable: true,
      }}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
    >
      <SwiperSlide><img src="https://www.metropol.gov.co/Banner/Reconocimiento-empresarial-de-sostenibilidad-Fun.-Con-Vida---Banner-5-Empresas-seleccionadasV2.jpg" className="img-fluid"/></SwiperSlide>
      <SwiperSlide><img src="https://www.metropol.gov.co/Banner/banner-mesa-reciclaje-2023.jpg" className="img-fluid"/></SwiperSlide>
      <SwiperSlide><img src="https://www.metropol.gov.co/Banner/amva-banner-rendicion-2023.jpg" className="img-fluid"/></SwiperSlide>               
    </Swiper>
    </div>
  );
};