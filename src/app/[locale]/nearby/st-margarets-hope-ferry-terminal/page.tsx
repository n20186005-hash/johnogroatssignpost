import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('st-margarets-hope-ferry-terminal');

export const generateMetadata = route.generateMetadata;
export default route.Page;
