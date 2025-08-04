export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  photo: string;
  qualifications: string[];
  ratings: {
    average: number;
    count: number;
  };
  testimonials: {
    patientName: string;
    comment: string;
  }[];
}
