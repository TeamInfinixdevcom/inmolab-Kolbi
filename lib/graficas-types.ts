export type ChartDatum = {
  label: string;
  value: number;
};

export type CommercialSummary = {
  records: number;
  quantity: number;
  byType: ChartDatum[];
};

export type GraphSummary = {
  properties: number;
  events: number;
  tasks: number;
  propertyStatus: ChartDatum[];
  eventStatus: ChartDatum[];
  taskStatus: ChartDatum[];
  propertiesByRegion: ChartDatum[];
  eventsByType: ChartDatum[];
  commercial: CommercialSummary;
};

export type TeamGraphSummary = {
  uid: string;
  name: string;
  role: string;
  properties: number;
  events: number;
  tasks: number;
  commercial: CommercialSummary;
};

export type GraphsResponse = {
  general: GraphSummary;
  personal: GraphSummary;
  team: TeamGraphSummary[] | null;
  weeks: string[];
};
