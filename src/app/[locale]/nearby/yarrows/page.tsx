import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('yarrows');

export const generateMetadata = route.generateMetadata;
export default route.Page;
