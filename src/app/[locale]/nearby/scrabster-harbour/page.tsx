import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('scrabster-harbour');

export const generateMetadata = route.generateMetadata;
export default route.Page;
