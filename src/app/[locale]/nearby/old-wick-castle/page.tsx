import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('old-wick-castle');

export const generateMetadata = route.generateMetadata;
export default route.Page;
