// Доповни тип Photo полями avg_color, alt і src з розмірами large та original
export type Photo = {
  id: number;
  avg_color: string;
  alt : string;
  src: {
    large: string;
    original: string;
  };
};