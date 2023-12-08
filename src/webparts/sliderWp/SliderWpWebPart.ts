import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneCheckbox,
  PropertyPaneDropdown,
  PropertyPaneLabel,
  PropertyPaneTextField
    
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { IReadonlyTheme } from '@microsoft/sp-component-base';

import * as strings from 'SliderWpWebPartStrings';
import SliderWp from './components/SliderWp';
import { ISliderWpProps } from './components/ISliderWpProps';
import * as jQuery from 'jquery';
import { getSP } from './pnpjsConfig';

export interface ISliderWpWebPartProps {
  componentName: string;
  legendCarousel:string;
  carouselTitle:string;
  carouselDescription:string;
}

export default class SliderWpWebPart extends BaseClientSideWebPart<ISliderWpWebPartProps> {
  
  private _isDarkTheme: boolean = false;
  private _environmentMessage: string = '';
    
  public render(): void {
    const element: React.ReactElement<ISliderWpProps> = React.createElement(
      SliderWp,
      {
        componentName: this.properties.componentName,
        legendCarousel:this.properties.legendCarousel,
        carouselTitle: this.properties.carouselTitle,
        carouselDescription:this.properties.carouselDescription,
        isDarkTheme: this._isDarkTheme,
        environmentMessage: this._environmentMessage,
        hasTeamsContext: !!this.context.sdks.microsoftTeams,
        userDisplayName: this.context.pageContext.user.displayName
      }
    );

    ReactDom.render(element, this.domElement);
  }  
  protected onInit(): Promise<void> {    
    return this._getEnvironmentMessage().then(message => {
      this._environmentMessage = message;
      getSP(this.context);
      jQuery("#workbenchPageContent").prop("style", "max-width: none");
      jQuery(".SPCanvas-canvas").prop("style", "max-width: none");
      jQuery(".CanvasZone").prop("style", "max-width: none");   
    });
  }



  private _getEnvironmentMessage(): Promise<string> {
    if (!!this.context.sdks.microsoftTeams) { // running in Teams, office.com or Outlook
      return this.context.sdks.microsoftTeams.teamsJs.app.getContext()
        .then(context => {
          let environmentMessage: string = '';
          switch (context.app.host.name) {
            case 'Office': // running in Office
              environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentOffice : strings.AppOfficeEnvironment;
              break;
            case 'Outlook': // running in Outlook
              environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentOutlook : strings.AppOutlookEnvironment;
              break;
            case 'Teams': // running in Teams
              environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentTeams : strings.AppTeamsTabEnvironment;
              break;
            default:
              throw new Error('Unknown host');
          }

          return environmentMessage;
        });
    }

    return Promise.resolve(this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentSharePoint : strings.AppSharePointEnvironment);
  }

  protected onThemeChanged(currentTheme: IReadonlyTheme | undefined): void {
    if (!currentTheme) {
      return;
    }

    this._isDarkTheme = !!currentTheme.isInverted;
    const {
      semanticColors
    } = currentTheme;

    if (semanticColors) {
      this.domElement.style.setProperty('--bodyText', semanticColors.bodyText || null);
      this.domElement.style.setProperty('--link', semanticColors.link || null);
      this.domElement.style.setProperty('--linkHovered', semanticColors.linkHovered || null);
    }

  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    let optionLabel:any; // eslint-disable-line @typescript-eslint/no-explicit-any
    if(this.properties.componentName==='Carousel'){
      optionLabel=PropertyPaneLabel('labelField', {
        text: "Opciones Carousel: "        
      })
    }else{
      optionLabel=PropertyPaneLabel('labelField', {
        text: ""        
      })
    }
    return {
      pages: [
        {
          header: {
            description: "Esta aplicación permite utilizar un Slider o un Carrousel de imágenes"
          },
          groups: [
            {
              groupName: "Propiedades",
              groupFields: [
                PropertyPaneDropdown('componentName', { 
                  label: 'Seleccione un componente:', 
                  disabled: false, 
                  options: [ 
                    { key: 'Slider', text: 'Slider' }, 
                    { key: 'Carousel', text: 'Carousel' },                    
                    { key: 'RedesSociales', text: 'Redes Sociales' }                    
                  ] 
                }),
                optionLabel,
                PropertyPaneTextField('legendCarousel', {
                  label: "Texto componente: ",
                  disabled:this.properties.componentName==='Carousel' ? false : true
                }),
                PropertyPaneCheckbox('carouselTitle',{  
                  checked:false,  
                  disabled:this.properties.componentName==='Carousel' ? false : true,  
                  text: 'Mostrar título'  
                }),  
                PropertyPaneCheckbox('carouselDescription',{  
                  checked:false,  
                  disabled:this.properties.componentName==='Carousel' ? false : true,  
                  text: 'Mostrar descripción' 
                })  
              ]
            }
          ]
        }
      ]
    };
  }
}
