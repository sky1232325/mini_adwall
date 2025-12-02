import type { Ad } from '../types';

export const calculateScore = (ad: Ad): number => {
  // a.pricing + (a.pricing * a.clicked * 0.42)
  return ad.price + (ad.price * ad.clicks * 0.42);
};

export const sortAds = (ads: Ad[]): Ad[] => {
  return [...ads].sort((a, b) => calculateScore(b) - calculateScore(a));
};
