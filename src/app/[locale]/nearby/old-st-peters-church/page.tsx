import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('old-st-peters-church');

export const generateMetadata = route.generateMetadata;
export default route.Page;
