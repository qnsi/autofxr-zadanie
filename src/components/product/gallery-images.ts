import type { ImageSource } from 'expo-image';

export type GalleryImage = {
  source: ImageSource;
  thumbnail: ImageSource;
  label: string;
};

// Only 61×61 versions of photos 2 and 3 came with the design. Swap in
// full-resolution files when they are available.
export const PRODUCT_IMAGES: GalleryImage[] = [
  {
    source: require('@/assets/images/product/brake-pads.png'),
    thumbnail: require('@/assets/images/product/thumb-1.png'),
    label: 'Zdjęcie 1',
  },
  {
    source: require('@/assets/images/product/thumb-2.png'),
    thumbnail: require('@/assets/images/product/thumb-2.png'),
    label: 'Zdjęcie 2',
  },
  {
    source: require('@/assets/images/product/thumb-technical.png'),
    thumbnail: require('@/assets/images/product/thumb-technical.png'),
    label: 'Zdjęcie 3 – rysunek techniczny',
  },
];
