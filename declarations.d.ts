declare module 'react-native-wheel-scroll-picker' {
  import { ComponentType } from 'react';

  interface WheelScrollPickerProps {
    dataSource: string[];
    selectedIndex: number;
    onValueChange: (value: string, index: number) => void;
    renderItem: (data: string, index: number, isSelected: boolean) => JSX.Element;
    wrapperHeight?: number;
    wrapperBackground?: string;
    itemHeight?: number;
    highlightColor?: string;
    highlightBorderWidth?: number;
  }

  
  const WheelScrollPicker: ComponentType<WheelScrollPickerProps>;
  export default WheelScrollPicker;
}

declare module '*.svg' {
  import React from 'react';
  import { SvgProps } from 'react-native-svg';
  const content: React.FC<SvgProps>;
  export default content;
}
