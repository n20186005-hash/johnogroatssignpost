import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('thurso-castle');

export const generateMetadata = route.generateMetadata;
export default route.Page;
