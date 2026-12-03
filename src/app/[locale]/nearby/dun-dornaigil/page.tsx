import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('dun-dornaigil');

export const generateMetadata = route.generateMetadata;
export default route.Page;
