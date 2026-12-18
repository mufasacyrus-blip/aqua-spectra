import type { KenyanCounty } from "@shared/counties";

interface CountyCenter {
  county: KenyanCounty;
  town: string;
  latitude: number;
  longitude: number;
}

const countyCenters: CountyCenter[] = [
  { county: "Baringo", town: "Kabarnet", latitude: 0.4919, longitude: 35.7436 },
  { county: "Bomet", town: "Bomet", latitude: -0.7813, longitude: 35.3416 },
  { county: "Bungoma", town: "Bungoma", latitude: 0.5635, longitude: 34.5606 },
  { county: "Busia", town: "Busia", latitude: 0.4608, longitude: 34.1115 },
  { county: "Elgeyo-Marakwet", town: "Iten", latitude: 0.6703, longitude: 35.5081 },
  { county: "Embu", town: "Embu", latitude: -0.5397, longitude: 37.4574 },
  { county: "Garissa", town: "Garissa", latitude: -0.4532, longitude: 39.6461 },
  { county: "Homa Bay", town: "Homa Bay", latitude: -0.5273, longitude: 34.4571 },
  { county: "Isiolo", town: "Isiolo", latitude: 0.3546, longitude: 37.5822 },
  { county: "Kajiado", town: "Kajiado", latitude: -1.8524, longitude: 36.7768 },
  { county: "Kakamega", town: "Kakamega", latitude: 0.2827, longitude: 34.7519 },
  { county: "Kericho", town: "Kericho", latitude: -0.3689, longitude: 35.2863 },
  { county: "Kiambu", town: "Kiambu", latitude: -1.1714, longitude: 36.8356 },
  { county: "Kilifi", town: "Kilifi", latitude: -3.6305, longitude: 39.8499 },
  { county: "Kirinyaga", town: "Kerugoya", latitude: -0.4989, longitude: 37.2803 },
  { county: "Kisii", town: "Kisii", latitude: -0.6817, longitude: 34.7667 },
  { county: "Kisumu", town: "Kisumu", latitude: -0.1022, longitude: 34.7617 },
  { county: "Kitui", town: "Kitui", latitude: -1.3669, longitude: 38.0106 },
  { county: "Kwale", town: "Kwale", latitude: -4.1737, longitude: 39.4521 },
  { county: "Laikipia", town: "Nanyuki", latitude: 0.0167, longitude: 37.0728 },
  { county: "Lamu", town: "Lamu", latitude: -2.2717, longitude: 40.9020 },
  { county: "Machakos", town: "Machakos", latitude: -1.5177, longitude: 37.2634 },
  { county: "Makueni", town: "Wote", latitude: -1.7808, longitude: 37.6288 },
  { county: "Mandera", town: "Mandera", latitude: 3.9373, longitude: 41.8569 },
  { county: "Marsabit", town: "Marsabit", latitude: 2.3284, longitude: 37.9899 },
  { county: "Meru", town: "Meru", latitude: 0.0463, longitude: 37.6559 },
  { county: "Migori", town: "Migori", latitude: -1.0634, longitude: 34.4731 },
  { county: "Mombasa", town: "Mombasa", latitude: -4.0435, longitude: 39.6682 },
  { county: "Murang'a", town: "Murang'a", latitude: -0.721, longitude: 37.1526 },
  { county: "Nairobi", town: "Nairobi", latitude: -1.2921, longitude: 36.8219 },
  { county: "Nakuru", town: "Nakuru", latitude: -0.3031, longitude: 36.0800 },
  { county: "Nandi", town: "Kapsabet", latitude: 0.2039, longitude: 35.1050 },
  { county: "Narok", town: "Narok", latitude: -1.0876, longitude: 35.8711 },
  { county: "Nyamira", town: "Nyamira", latitude: -0.5633, longitude: 34.9358 },
  { county: "Nyandarua", town: "Ol Kalou", latitude: -0.2709, longitude: 36.3792 },
  { county: "Nyeri", town: "Nyeri", latitude: -0.4167, longitude: 36.9500 },
  { county: "Samburu", town: "Maralal", latitude: 1.0968, longitude: 36.6980 },
  { county: "Siaya", town: "Siaya", latitude: 0.0607, longitude: 34.2881 },
  { county: "Taita-Taveta", town: "Voi", latitude: -3.3961, longitude: 38.5561 },
  { county: "Tana River", town: "Hola", latitude: -1.5026, longitude: 40.0300 },
  { county: "Tharaka-Nithi", town: "Chuka", latitude: -0.3332, longitude: 37.6490 },
  { county: "Trans Nzoia", town: "Kitale", latitude: 1.0157, longitude: 35.0062 },
  { county: "Turkana", town: "Lodwar", latitude: 3.1191, longitude: 35.5966 },
  { county: "Uasin Gishu", town: "Eldoret", latitude: 0.5143, longitude: 35.2698 },
  { county: "Vihiga", town: "Mbale", latitude: 0.0822, longitude: 34.7233 },
  { county: "Wajir", town: "Wajir", latitude: 1.7471, longitude: 40.0573 },
  { county: "West Pokot", town: "Kapenguria", latitude: 1.2389, longitude: 35.1118 },
];

const specialistProfiles = [
  {
    title: "Water Quality Engineer",
    qualifications: "BSc Environmental Science; certified water quality testing; 8 years of field experience.",
    services: "Water testing, treatment plans, filtration installation",
  },
  {
    title: "Water Treatment Technician",
    qualifications: "Diploma in Water Engineering; certified laboratory and chlorination training.",
    services: "Household treatment, disinfection, turbidity reduction",
  },
  {
    title: "Environmental Health Specialist",
    qualifications: "BSc Public Health; water safety and sanitation certification; 6 years of experience.",
    services: "Public health assessment, safe-water education, retesting",
  },
  {
    title: "Water Systems Consultant",
    qualifications: "Water systems certification; pump and filtration specialist; 10 years of experience.",
    services: "Borehole advice, filtration systems, maintenance",
  },
] as const;

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function getDemoSpecialists() {
  let contactNumber = 1;

  return countyCenters.flatMap((center) =>
    specialistProfiles.map((profile, index) => {
      const contact = `+254 700 200 ${String(contactNumber++).padStart(3, "0")}`;
      const coordinateOffset = [0, 0.008, -0.006, 0.004][index];

      return {
        userId: `demo-specialist-${slugify(center.county)}-${index + 1}`,
        name: `${profile.title} - ${center.county}`,
        county: center.county,
        qualifications: profile.qualifications,
        services: profile.services,
        address: `${center.town} Water Services Centre, ${center.county} County`,
        contact,
        latitude: center.latitude + coordinateOffset,
        longitude: center.longitude + coordinateOffset,
        isVerified: true,
      };
    }),
  );
}