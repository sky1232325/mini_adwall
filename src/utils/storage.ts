import type { Ad } from '../types';

const STORAGE_KEY = 'mini_adwall_ads';

export const getAds = (): Ad[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveAds = (ads: Ad[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ads));
};

export const addAd = (ad: Ad) => {
  const ads = getAds();
  ads.push(ad);
  saveAds(ads);
};

export const updateAd = (updatedAd: Ad) => {
  const ads = getAds();
  const index = ads.findIndex(a => a.id === updatedAd.id);
  if (index !== -1) {
    ads[index] = updatedAd;
    saveAds(ads);
  }
};

export const deleteAd = (id: string) => {
  const ads = getAds();
  const newAds = ads.filter(a => a.id !== id);
  saveAds(newAds);
};
