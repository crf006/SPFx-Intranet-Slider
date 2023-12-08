import * as React from 'react';

import { ISliderWpProps } from './ISliderWpProps';
import { SwipperSlider } from './SwipperSlider';
import RedesSociales from './RedesSociales';
import Carousel from './Carousel'

export default class SliderWp extends React.Component<ISliderWpProps, {}> {
  public render(): React.ReactElement<ISliderWpProps> {    
    console.log("Props: ",this.props);
    let componente;
    if(this.props.componentName==='Slider'){
      componente=<SwipperSlider/>;
    }else if(this.props.componentName==='Carousel'){
      componente= <Carousel
        LegendCarousel={this.props.legendCarousel}
        TitleVisible={this.props.carouselTitle}
        DescriptionVisible={this.props.carouselDescription}
      />;
    }else if(this.props.componentName==='RedesSociales'){
      componente=<RedesSociales/>;
    }
    return (
        <div>    
          {componente}
        </div>
      );
  }
}
