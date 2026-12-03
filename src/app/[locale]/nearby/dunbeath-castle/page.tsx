import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('dunbeath-castle');

export const generateMetadata = route.generateMetadata;
export default route.Page;
