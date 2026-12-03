import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('wick-heritage-museum');

export const generateMetadata = route.generateMetadata;
export default route.Page;
