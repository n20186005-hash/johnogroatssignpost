import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('hill-o-many-stanes');

export const generateMetadata = route.generateMetadata;
export default route.Page;
