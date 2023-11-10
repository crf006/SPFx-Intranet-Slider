import * as React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.min.css';
import 'swiper/swiper.min.css';
import 'swiper/components/pagination/pagination.min.css';
import SwiperCore, { Navigation, Pagination } from 'swiper';

import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.js";
import * as $ from 'jquery';

SwiperCore.use([Navigation,Pagination]);


export const SwipperSlider = (): JSX.Element => {
  return (
    <>
    ${$.fn.jquery}
    <Swiper
      navigation={true}
      spaceBetween={50}
      slidesPerView={"auto"}
      pagination={{
        clickable: true,
      }}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
    >
      <SwiperSlide><img src="https://www.metropol.gov.co/Banner/amva-banner-catastro-2023.jpg" className="img-fluid"/></SwiperSlide>
      <SwiperSlide><img src="https://www.metropol.gov.co/Banner/banner-home-convocatorias-2023.jpg" className="img-fluid"/></SwiperSlide>
      <SwiperSlide><img src="https://www.metropol.gov.co/Banner/amva-banner-catastro-2023.jpg" className="img-fluid"/></SwiperSlide>
      <SwiperSlide>Slide 4</SwiperSlide>
      
    </Swiper>
    </>
  );
};