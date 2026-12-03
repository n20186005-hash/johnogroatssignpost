import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('sandside-bay');

export const generateMetadata = route.generateMetadata;
export default route.Page;
