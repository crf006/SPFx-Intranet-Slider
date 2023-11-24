import * as React from 'react';
import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.min.css';
import 'swiper/swiper.min.css';
import 'swiper/components/pagination/pagination.min.css';
import SwiperCore, { Navigation, Pagination } from 'swiper';
import { getSP } from "../pnpjsConfig";
import { SPFI } from "@pnp/sp";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.js";
import "@pnp/sp/webs";
import '../assets/css/stylesBannerSlider.css';

SwiperCore.use([Navigation, Pagination]);




export const SwipperSlider = (): JSX.Element => {
  //const [itemsBanner, setItemsBanner] = useState({ url: '', orden: '' });
  const [itemsBanner, setItemsBanner] = useState([]);
  const getFieldsDataList = async (fields: string, listName: string, query: string) => {
    const sp: SPFI = getSP();
    const dataResult = {
      success: false,
      errorMessage: '',
      data: []
    };
    try {
      let result: [] = await sp.web.lists.getByTitle(`${listName}`).items.select(fields).filter(`${query}`).orderBy("Orden", true)();
      console.log("Result: ", result);
      if (result.length > 0) {
        dataResult.success = true;
        dataResult.errorMessage = '';
        dataResult.data = result;
      }
      else {
        dataResult.success = false;
        dataResult.errorMessage = 'No se encontraron resultados';
        dataResult.data = [];
      }
      return dataResult;
    } catch (err) {
      dataResult.success = true;
      dataResult.errorMessage = err;
      dataResult.data = [];
      return dataResult;
    }
  };
  async function getItemsBanner() {
    var response = await getFieldsDataList("id,FileRef", "SliderHome", "");
    if (response.success) {
      console.log("response.data: ", response.data);
      setItemsBanner(response.data);
      /*response.data.forEach((item: any) => {
        setItemsBanner({ url: item.FileRef, orden: item.Orden });
      });*/
    }
  }
  async function loadStartupItems() {
    //const  _sp: SPFI= getSP();
    //const webData = await _sp.web();
    getItemsBanner();
  }
  useEffect(() => {
    loadStartupItems().catch(console.error);

  }, []);
  return (

    <div id="bannerWP">
        {itemsBanner.length>0 ?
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
          {itemsBanner.map((banner: any) => {
            return (
              <>
                <SwiperSlide><img src={banner.FileRef} className="img-fluid" /></SwiperSlide>
              </>);
          })
          }

        </Swiper>
        :
        <div>Items not found</div>
      }
    </div>
  );
};