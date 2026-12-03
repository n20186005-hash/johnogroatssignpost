import { nearbyPlaceRoute } from '@/components/NearbyPlacePage';

const route = nearbyPlaceRoute('nybster-broch');

export const generateMetadata = route.generateMetadata;
export default route.Page;
