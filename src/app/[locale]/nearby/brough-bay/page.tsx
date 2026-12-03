import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('brough-bay');

export const generateMetadata = route.generateMetadata;
export default route.Page;
