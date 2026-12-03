import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('keiss-castle');

export const generateMetadata = route.generateMetadata;
export default route.Page;
