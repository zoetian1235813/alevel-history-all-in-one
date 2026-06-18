import { CourseData } from "../../types/slides";
import { franceExpandedData } from "../../data/france_expanded";

// France uses the expanded high-density dataset (overrides the base france.tsx)
const data = franceExpandedData as unknown as CourseData;

export default data;
