import * as React from 'react';
import { useEffect,useState } from 'react';
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { SPComponentLoader } from '@microsoft/sp-loader';

import { getSP } from "../pnpjsConfig";
import { SPFI } from "@pnp/sp";

import '../assets/css/carousel.css';

interface ItemsCarousel {
  Id: number;
  Title: string;
  Url: string;
  Image: string;
  Description: string;
}
export default function Carousel({LegendCarousel,TitleVisible,DescriptionVisible}:{LegendCarousel:string,TitleVisible:string,DescriptionVisible:string}) {
  const [itemsCarousel, setItemsCarousel] = useState<ItemsCarousel[]>([]);

  const getFieldsDataList = async (fields: string, listName: string, query: string) => {
    const sp: SPFI = getSP();
    const dataResult = {
      success: false,
      errorMessage: '',
      data: []
    };
    try {
      const result: [] = await sp.web.lists.getByTitle(`${listName}`).items.select(fields).filter(`${query}`)();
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
  const getItemsCarousel = async (): Promise<any> => { // eslint-disable-line @typescript-eslint/no-explicit-any
    const response = await getFieldsDataList("Id,Title,Imagen,Descripcion,Url", "Carousel", "");
    const arrayResponse:any[]=[];  // eslint-disable-line @typescript-eslint/no-explicit-any
    if (response.success) {
      response.data.forEach((item:any)=> { // eslint-disable-line @typescript-eslint/no-explicit-any
        const objResponse:ItemsCarousel={
          Id: 0,
          Title: '',
          Url: '',
          Image: '',
          Description: ''
        };    
        const imageUrl=JSON.parse(item.Imagen); 
        objResponse.Id=item.Id;
        objResponse.Title=item.Title;
        objResponse.Image=imageUrl.serverRelativeUrl;
        objResponse.Description=item.Descripcion;        
        arrayResponse.push(objResponse);
      });
      setItemsCarousel(arrayResponse);      
    }
  };
  const loadStartupComponents = async ():Promise<void> => {
    await getItemsCarousel();
  };
  useEffect(() => {
    loadStartupComponents(); 
  }, []);
  
  const settings = {
    dots: true,
    infinite: true,
    speed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1000,
    responsive: [
      {
        breakpoint: 1300,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 760,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 2
        }
      }
    ]
  };
  const cssURL = "https://fonts.googleapis.com/css?family=Roboto";
  SPComponentLoader.loadCss(cssURL);
  return (
    <div className='carouselAMVA'>      
      <div className="content">
        <h2 className="header">{LegendCarousel}</h2>
        <div className="container">
          <Slider {...settings}>
            {itemsCarousel.map((item) => (
              <div key={item.Id}>
                <img src={item.Image} className="img" />
                {TitleVisible ? <h2 className="title">{item.Title}</h2> : ''}
                {DescriptionVisible ? <p className="description">{item.Description}</p> : ''}
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
}