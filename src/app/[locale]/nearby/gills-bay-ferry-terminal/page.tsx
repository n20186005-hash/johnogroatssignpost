import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('gills-bay-ferry-terminal');

export const generateMetadata = route.generateMetadata;
export default route.Page;
