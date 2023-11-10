import * as React from 'react';

import { ISliderWpProps } from './ISliderWpProps';


import { SwipperSlider } from './SwipperSlider';

export default class SliderWp extends React.Component<ISliderWpProps, {}> {
  public render(): React.ReactElement<ISliderWpProps> {
    
    return (
        <div>         
          <SwipperSlider/>
      </div>
      );
  }
}
