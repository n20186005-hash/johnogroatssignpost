import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('grey-cairns-of-camster');

export const generateMetadata = route.generateMetadata;
export default route.Page;
