import { Images } from './images';
import { ImageSourcePropType } from 'react-native';

export interface Topic {
  id: string;
  label: string;
  color: string;
  image: ImageSourcePropType;
}

export const topics: Topic[] = [
  { id: '1', label: 'Reduce Stress',        color: '#8E97FD', image: Images.topicReduceStress },
  { id: '2', label: 'Improve Performance',  color: '#FA6E5A', image: Images.topicImprovePerformance },
  { id: '3', label: 'Increase Happiness',   color: '#F5A623', image: Images.topicIncreaseHappiness },
  { id: '4', label: 'Reduce Anxiety',       color: '#FF8C69', image: Images.topicReduceAnxiety },
  { id: '5', label: 'Personal Growth',      color: '#4CAF7D', image: Images.topicPersonalGrowth },
  { id: '6', label: 'Better Sleep',         color: '#3F414E', image: Images.topicBetterSleep },
];