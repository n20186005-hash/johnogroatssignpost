import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('whaligoe-steps');

export const generateMetadata = route.generateMetadata;
export default route.Page;
