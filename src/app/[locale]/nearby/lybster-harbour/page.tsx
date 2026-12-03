import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('lybster-harbour');

export const generateMetadata = route.generateMetadata;
export default route.Page;
