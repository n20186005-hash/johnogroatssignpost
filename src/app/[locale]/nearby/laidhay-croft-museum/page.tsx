import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('laidhay-croft-museum');

export const generateMetadata = route.generateMetadata;
export default route.Page;
