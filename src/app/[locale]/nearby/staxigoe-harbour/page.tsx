import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('staxigoe-harbour');

export const generateMetadata = route.generateMetadata;
export default route.Page;
