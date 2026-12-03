import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('st-johns-loch');

export const generateMetadata = route.generateMetadata;
export default route.Page;
