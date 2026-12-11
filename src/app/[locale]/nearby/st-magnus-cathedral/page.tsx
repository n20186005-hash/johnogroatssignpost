import { expansionPlaceRoute } from '@/components/ExpansionPlacePage';

const route = expansionPlaceRoute('st-magnus-cathedral');

export const generateMetadata = route.generateMetadata;
export default route.Page;
