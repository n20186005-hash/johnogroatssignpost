import data from './nearby-expansion.json';

export type PlaceCopy = {
  name: string;
  description: string;
  intro: string;
  sections: [string, string][];
  faq: [string, string][];
};
export type ExpansionPlace = {
  slug: string;
  mapUrl: string;
  checkedAt: string;
  sources: { labelEn: string; labelZh: string; url: string }[];
  photo: { path: string; source: string; credit: string; license: string; licenseUrl: string;
    captionEn: string; captionZh: string; width: number; height: number };
  en: PlaceCopy;
  zh: PlaceCopy;
};
export const expansionPlaces = data as ExpansionPlace[];
