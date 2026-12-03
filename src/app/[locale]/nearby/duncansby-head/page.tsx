import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('duncansby-head');

export const generateMetadata = route.generateMetadata;
export default route.Page;
