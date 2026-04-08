import { ImageSourcePropType } from 'react-native';
import { Images } from './images';

export interface FeaturedCard {
  id: string;
  title: string;
  type: string;
  duration: string;
  color: string;
  image: ImageSourcePropType;
  buttonDark: boolean;
}

export interface RecommendedItem {
  id: string;
  title: string;
  type: string;
  duration: string;
  color: string;
  image: ImageSourcePropType;
}

export const featuredCards: FeaturedCard[] = [
  {
    id: '1',
    title: 'Basics',
    type: 'COURSE',
    duration: '3-10 MIN',
    color: '#8E97FD',
    image: Images.featuredBasics,
    buttonDark: false,
  },
  {
    id: '2',
    title: 'Relaxation',
    type: 'MUSIC',
    duration: '3-10 MIN',
    color: '#FFCF86',
    image: Images.featuredRelaxation,
    buttonDark: true,
  },
];

export const recommendedItems: RecommendedItem[] = [
  {
    id: '1',
    title: 'Focus',
    type: 'MEDITATION',
    duration: '3-10 MIN',
    color: '#B5C8E2',
    image: Images.recommendedFocus,
  },
  {
    id: '2',
    title: 'Happiness',
    type: 'MEDITATION',
    duration: '3-10 MIN',
    color: '#FFCF86',
    image: Images.recommendedHappiness,
  },
];