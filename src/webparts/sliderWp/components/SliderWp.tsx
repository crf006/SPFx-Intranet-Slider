import * as React from 'react';

import { ISliderWpProps } from './ISliderWpProps';
import { SwipperSlider } from './SwipperSlider';
import Carousel from './Carousel'

export default class SliderWp extends React.Component<ISliderWpProps, {}> {
  public render(): React.ReactElement<ISliderWpProps> {    
    console.log("Props: ",this.props);
    return (
        <div>    
          {this.props.componentName==='Slider' ?      
          <SwipperSlider/>
          :
          <Carousel
            LegendCarousel={this.props.legendCarousel}
            TitleVisible={this.props.carouselTitle}
            DescriptionVisible={this.props.carouselDescription}
          />
          }
        </div>
      );
  }
}
