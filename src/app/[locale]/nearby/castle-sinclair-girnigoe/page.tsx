import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('castle-sinclair-girnigoe');

export const generateMetadata = route.generateMetadata;
export default route.Page;
