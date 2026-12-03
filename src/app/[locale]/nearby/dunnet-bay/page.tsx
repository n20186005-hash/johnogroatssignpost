import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('dunnet-bay');

export const generateMetadata = route.generateMetadata;
export default route.Page;
