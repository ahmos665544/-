export type CatColorId = 'ginger' | 'cream' | 'gray' | 'charcoal' | 'calico';
export type CatStyleId = 'classic' | 'fluffy' | 'sleepy' | 'royal';

export interface CatConfig {
  name: string;
  colorId: CatColorId;
  styleId: CatStyleId;
}

export interface CatColorPalette {
  id: CatColorId;
  labelAr: string;
  labelEn: string;
  coat: string;
  belly: string;
  accent: string;
  stripe: string;
  innerEar: string;
  nose: string;
  swatch: string;
  hasPatches?: boolean;
}

export const CAT_COLORS: CatColorPalette[] = [
  {
    id: 'ginger',
    labelAr: 'مشمشي',
    labelEn: 'Ginger',
    coat: '#E3BC8E',
    belly: '#F8EEDC',
    accent: '#C9975F',
    stripe: '#B88048',
    innerEar: '#EFC3B8',
    nose: '#C97E78',
    swatch: '#D8A26A',
  },
  {
    id: 'cream',
    labelAr: 'كريمي',
    labelEn: 'Cream',
    coat: '#F2E5CF',
    belly: '#FFF9EF',
    accent: '#D4BEA0',
    stripe: '#C7AC87',
    innerEar: '#F2C9BE',
    nose: '#CA8A84',
    swatch: '#EAD7B8',
  },
  {
    id: 'gray',
    labelAr: 'رمادي',
    labelEn: 'Gray',
    coat: '#B4BAC1',
    belly: '#EEF0F2',
    accent: '#7D858E',
    stripe: '#6C757F',
    innerEar: '#E2C0C0',
    nose: '#B57B80',
    swatch: '#9FA7B0',
  },
  {
    id: 'charcoal',
    labelAr: 'فحمي',
    labelEn: 'Charcoal',
    coat: '#4B4F54',
    belly: '#D8DADF',
    accent: '#303337',
    stripe: '#26292D',
    innerEar: '#C9A2A0',
    nose: '#C48A8A',
    swatch: '#43474C',
  },
  {
    id: 'calico',
    labelAr: 'مرقّط',
    labelEn: 'Calico',
    coat: '#F4ECE0',
    belly: '#FFFFFF',
    accent: '#CE8C4E',
    stripe: '#C47B3B',
    innerEar: '#F0C4B8',
    nose: '#C97E78',
    swatch: '#E5B27C',
    hasPatches: true,
  },
];

export interface CatStyleOption {
  id: CatStyleId;
  labelAr: string;
  labelEn: string;
}

export const CAT_STYLES: CatStyleOption[] = [
  { id: 'classic', labelAr: 'كلاسيكي', labelEn: 'Classic' },
  { id: 'fluffy', labelAr: 'فروي', labelEn: 'Fluffy' },
  { id: 'sleepy', labelAr: 'هادئ', labelEn: 'Calm' },
  { id: 'royal', labelAr: 'مميز', labelEn: 'Royal' },
];

export const DEFAULT_CAT_CONFIG: CatConfig = {
  name: '',
  colorId: 'ginger',
  styleId: 'classic',
};

export function getCatColorPalette(colorId: CatColorId): CatColorPalette {
  return CAT_COLORS.find((c) => c.id === colorId) ?? CAT_COLORS[0];
}
