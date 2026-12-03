import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('helmsdale-harbour');

export const generateMetadata = route.generateMetadata;
export default route.Page;
