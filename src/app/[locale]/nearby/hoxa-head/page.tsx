import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('hoxa-head');

export const generateMetadata = route.generateMetadata;
export default route.Page;
