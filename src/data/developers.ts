import emaarLogo from "@/assets/logos/emaar-logo.png";
import damacLogo from "@/assets/logos/damac-logo.png";
import sobhaLogo from "@/assets/logos/sobha-logo.png";
import aziziLogo from "@/assets/logos/azizi-logo.png";
import aradaLogo from "@/assets/logos/arada-logo.png";
import binghattiLogo from "@/assets/logos/binghatti-logo.png";
import ellingtonLogo from "@/assets/logos/ellington-logo.png";
import omniyatLogo from "@/assets/logos/omniyat-logo.png";
import meraasLogo from "@/assets/logos/meraas-logo.png";
import nakheelLogo from "@/assets/logos/nakheel-logo.png";
import samanaLogo from "@/assets/logos/samana-logo.png";
import danubeLogo from "@/assets/logos/danube-logo.png";
import tigerLogo from "@/assets/logos/tiger-logo.png";
import magLogo from "@/assets/logos/mag-logo.png";
import aldarLogo from "@/assets/logos/aldar-logo.png";

export interface Developer {
  slug: string;
  name: string;
  fullName: string;
  country: string;
  yearEstablished: string;
  founder: string;
  mission: string;
  description: string;
  image: string;
  logo: string;
}

export const developers: Developer[] = [
  {
    slug: "emaar",
    name: "EMAAR",
    fullName: "Emaar Properties",
    country: "United Arab Emirates",
    yearEstablished: "1997",
    founder: "Mohamed Alabbar",
    mission: "To shape the future of real estate by creating smart, sustainable, and master-planned communities.",
    description: "Emaar Properties is a leading property development company based in Dubai, UAE. Founded in 1997 by Mohamed Alabbar, Emaar is best known for iconic projects like the Burj Khalifa, the world's tallest building, and the Dubai Mall. Specializing in residential, commercial, and hospitality properties, Emaar delivers high-quality, innovative developments that enhance urban lifestyles.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80",
    logo: emaarLogo,
  },
  {
    slug: "damac",
    name: "DAMAC",
    fullName: "DAMAC Properties",
    country: "United Arab Emirates",
    yearEstablished: "2002",
    founder: "Hussain Sajwani",
    mission: "To deliver luxury living experiences through innovative design and world-class quality.",
    description: "DAMAC Properties, founded in 2002 by Hussain Sajwani, is a global leader in luxury real estate development. With a portfolio spanning the Middle East, the company has delivered tens of thousands of luxury units and partnered with brands like Versace, Fendi, and Cavalli to create iconic branded residences.",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80",
    logo: damacLogo,
  },
  {
    slug: "sobha",
    name: "SOBHA",
    fullName: "Sobha Group",
    country: "United Arab Emirates",
    yearEstablished: "1976",
    founder: "P. N. C. Menon",
    mission: "To transform the way people perceive quality in real estate through backward integration.",
    description: "Sobha Group was founded in 1976 by Puthan Naduvakkatt Chenthamaraksha Menon, often referred to as P. N. C. Menon. The group is renowned for its commitment to quality, with a unique backward integration model that gives them control over the entire construction process from concept to completion.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
    logo: sobhaLogo,
  },
  {
    slug: "azizi",
    name: "AZIZI",
    fullName: "Azizi Developments",
    country: "United Arab Emirates",
    yearEstablished: "2007",
    founder: "Mirwais Azizi",
    mission: "To contribute to Dubai's vision by developing iconic residential and commercial projects.",
    description: "Azizi Developments, founded in 2007 by Mirwais Azizi, is a prominent real estate developer in Dubai, UAE. The company has a diversified portfolio of residential, commercial, and hospitality properties across prime locations in Dubai including Palm Jumeirah, Dubai Healthcare City, and Al Furjan.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    logo: aziziLogo,
  },
  {
    slug: "arada",
    name: "ARADA",
    fullName: "Arada",
    country: "United Arab Emirates",
    yearEstablished: "2017",
    founder: "Sheikh Sultan bin Ahmed Al Qasimi",
    mission: "To create vibrant, thriving communities that prioritize modern lifestyles and well-being.",
    description: "Arada, founded in 2017 by Sheikh Sultan bin Ahmed Al Qasimi, is a dynamic real estate developer based in Sharjah, UAE. The company focuses on creating master-planned communities that offer a blend of residential, retail, and entertainment experiences, with flagship projects like Aljada and Masaar.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
    logo: aradaLogo,
  },
  {
    slug: "binghatti",
    name: "BINGHATTI",
    fullName: "Binghatti",
    country: "United Arab Emirates",
    yearEstablished: "2008",
    founder: "Muhammad Binghatti",
    mission: "To redefine architecture through innovative design inspired by Islamic art and heritage.",
    description: "Binghatti, founded in 2008 by Muhammad Binghatti, is a renowned real estate developer in Dubai, UAE. Known for its distinctive architectural style that blends contemporary design with Islamic art motifs, Binghatti has established itself as a leading developer with projects across Dubai's most sought-after locations.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80",
    logo: binghattiLogo,
  },
  {
    slug: "ellington",
    name: "ELLINGTON",
    fullName: "Ellington Group",
    country: "United Arab Emirates",
    yearEstablished: "2014",
    founder: "Joseph Thomas",
    mission: "To develop beautifully designed homes that inspire a sense of belonging and community.",
    description: "The Ellington Group, founded in 2014 by Joseph Thomas, is a boutique property developer based in Dubai, UAE. Ellington is recognized for its design-led approach, creating residences that combine aesthetic beauty with functional living in premium locations across Dubai.",
    image: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=600&q=80",
    logo: ellingtonLogo,
  },
  {
    slug: "omniyat",
    name: "OMNIYAT",
    fullName: "Omniyat",
    country: "United Arab Emirates",
    yearEstablished: "2005",
    founder: "Mahdi Amjad",
    mission: "To create extraordinary experiences through exceptional architecture and design.",
    description: "Omniyat, founded in 2005 by Mahdi Amjad, is a luxury real estate developer based in Dubai, UAE. The company is known for commissioning world-renowned architects and designers to create landmark projects that push the boundaries of design and innovation in the region.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=80",
    logo: omniyatLogo,
  },
  {
    slug: "meraas",
    name: "MERAAS",
    fullName: "Meraas",
    country: "United Arab Emirates",
    yearEstablished: "2007",
    founder: "Government of Dubai",
    mission: "To develop innovative destinations that contribute to Dubai's position as a global city.",
    description: "Meraas is a Dubai-based holding company that develops innovative and unique concepts across multiple sectors. Known for creating iconic destinations like City Walk, Bluewaters Island, and La Mer, Meraas has transformed Dubai's urban landscape with world-class lifestyle, entertainment, and residential projects.",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80",
    logo: meraasLogo,
  },
  {
    slug: "nakheel",
    name: "NAKHEEL",
    fullName: "Nakheel",
    country: "United Arab Emirates",
    yearEstablished: "2000",
    founder: "Government of Dubai",
    mission: "To build world-class communities and destinations that enhance Dubai's global appeal.",
    description: "Nakheel is one of the world's largest and most innovative developers, responsible for iconic projects including the Palm Jumeirah, The World Islands, and Dragon City. As a Dubai government-backed developer, Nakheel has fundamentally shaped the emirate's coastline and skyline.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
    logo: nakheelLogo,
  },
  {
    slug: "samana",
    name: "SAMANA",
    fullName: "Samana",
    country: "United Arab Emirates",
    yearEstablished: "2016",
    founder: "Imran Farooq",
    mission: "To redefine modern living with iconic designs and lifestyle-driven communities.",
    description: "SAMANA Developers is a luxury real estate brand redefining modern living in Dubai. Known for its iconic designs and lifestyle-driven communities, SAMANA creates exceptional residential experiences with resort-style amenities and prime locations.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=80",
    logo: samanaLogo,
  },
  {
    slug: "danube",
    name: "DANUBE",
    fullName: "Danube Properties",
    country: "United Arab Emirates",
    yearEstablished: "2014",
    founder: "Rizwan Sajan",
    mission: "To make luxury living accessible to all through affordable yet premium developments.",
    description: "Danube Properties, a trusted Real Estate Company in Dubai, offers properties for sale in Dubai. Known for its affordable luxury concept, Danube has launched numerous successful projects with innovative payment plans that make homeownership accessible to a wider audience.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&q=80",
    logo: danubeLogo,
  },
  {
    slug: "tiger",
    name: "TIGER",
    fullName: "Tiger Group",
    country: "United Arab Emirates",
    yearEstablished: "1976",
    founder: "Tiger Group Founders",
    mission: "To participate effectively in the building of the United Arab Emirates by delivering landmark projects.",
    description: "TIGER GROUP was founded in 1976 with the inspiring vision of the founders to effectively participate in the building of the United Arab Emirates by delivering landmark projects that contribute to the nation's growth and development across multiple sectors.",
    image: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=600&q=80",
    logo: tigerLogo,
  },
  {
    slug: "mag",
    name: "MAG",
    fullName: "MAG Group",
    country: "United Arab Emirates",
    yearEstablished: "1978",
    founder: "Mohammed Abdulaziz Al Ghurair",
    mission: "To deliver world-class developments that set new benchmarks in the region.",
    description: "MAG Group, founded in 1978 by Mohammed Abdulaziz Al Ghurair, is a leading real estate developer based in Dubai, UAE. With decades of experience, MAG has established itself as a trusted name delivering premium residential and commercial projects across the Emirates.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=80",
    logo: magLogo,
  },
  {
    slug: "aldar",
    name: "ALDAR",
    fullName: "Aldar Properties",
    country: "United Arab Emirates",
    yearEstablished: "2004",
    founder: "Government of Abu Dhabi",
    mission: "To shape Abu Dhabi's future through iconic developments and sustainable communities.",
    description: "Aldar Properties is Abu Dhabi's leading real estate developer, known for iconic landmarks including Yas Island, Al Raha Beach, and the HQ building. As a publicly traded company, Aldar continues to drive the development of Abu Dhabi's most desirable destinations.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    logo: aldarLogo,
  },
];
