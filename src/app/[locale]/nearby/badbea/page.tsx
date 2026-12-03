import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('badbea');

export const generateMetadata = route.generateMetadata;
export default route.Page;
