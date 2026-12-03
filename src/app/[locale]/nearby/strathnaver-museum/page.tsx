import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('strathnaver-museum');

export const generateMetadata = route.generateMetadata;
export default route.Page;
