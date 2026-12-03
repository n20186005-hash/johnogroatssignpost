import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('forsinard-flows');

export const generateMetadata = route.generateMetadata;
export default route.Page;
