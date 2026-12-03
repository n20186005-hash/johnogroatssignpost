import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('achavanich');

export const generateMetadata = route.generateMetadata;
export default route.Page;
