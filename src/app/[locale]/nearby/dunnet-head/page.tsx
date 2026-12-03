import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('dunnet-head');

export const generateMetadata = route.generateMetadata;
export default route.Page;
