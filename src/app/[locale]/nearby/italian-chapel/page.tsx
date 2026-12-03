import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('italian-chapel');

export const generateMetadata = route.generateMetadata;
export default route.Page;
