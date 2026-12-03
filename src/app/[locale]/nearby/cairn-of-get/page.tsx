import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('cairn-of-get');

export const generateMetadata = route.generateMetadata;
export default route.Page;
