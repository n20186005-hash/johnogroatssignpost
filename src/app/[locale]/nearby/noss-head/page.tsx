import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('noss-head');

export const generateMetadata = route.generateMetadata;
export default route.Page;
