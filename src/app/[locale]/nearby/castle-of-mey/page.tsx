import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('castle-of-mey');

export const generateMetadata = route.generateMetadata;
export default route.Page;
