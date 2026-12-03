import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('watten-loch');

export const generateMetadata = route.generateMetadata;
export default route.Page;
