import type { Book, BookCategory } from './types';
import imageData from './placeholder-images.json';

const { placeholderImages: images } = imageData;

const findImage = (id: string) => {
  const img = images.find((i) => i.id === id);
  if (!img) {
    // Fallback for safety, though this shouldn't happen with correct data
    return {
      url: 'https://picsum.photos/seed/error/400/600',
      hint: 'placeholder',
    };
  }
  return { url: img.imageUrl, hint: img.imageHint };
};

export const categories: BookCategory[] = [
  'Culture',
  'History',
  'Politics',
  'Society',
  'Geography',
];

export const books: Book[] = [
  {
    id: '1',
    title: "Le Monde s'effondre",
    author: 'Chinua Achebe',
    country: 'Nigeria',
    category: 'Society',
    shortDescription:
      "Un roman puissant sur le choc des cultures à l'époque coloniale.",
    fullDescription:
      "Publié en 1958, ce roman fondateur de la littérature africaine moderne dépeint la vie pré-coloniale au Nigeria et l'arrivée des missionnaires européens. À travers le destin du protagoniste Okonkwo, Achebe explore les thèmes de l'identité, de la tradition et de la perte.",
    imageUrl: findImage('book-1').url,
    imageHint: findImage('book-1').hint,
    purchaseLink: '#',
    featured: true,
  },
  {
    id: '2',
    title: 'Une si longue lettre',
    author: 'Mariama Bâ',
    country: 'Sénégal',
    category: 'Culture',
    shortDescription:
      'Une œuvre féministe pionnière sur la condition des femmes au Sénégal.',
    fullDescription:
      "Ce roman épistolaire est une méditation profonde sur les questions sociales, la famille et le rôle des femmes dans la société sénégalaise post-indépendance. La narratrice, Ramatoulaye, écrit à son amie Aïssatou après la mort de son mari, réfléchissant sur leur vie et leurs choix.",
    imageUrl: findImage('book-2').url,
    imageHint: findImage('book-2').hint,
    purchaseLink: '#',
    featured: true,
  },
  {
    id: '3',
    title: 'Les Soleils des indépendances',
    author: 'Ahmadou Kourouma',
    country: "Côte d'Ivoire",
    category: 'Politics',
    shortDescription:
      'Une critique acerbe des désillusions post-indépendance.',
    fullDescription:
      "Avec un style unique et une langue inventive, Kourouma raconte l'histoire de Fama, un prince Malinké déchu, qui navigue dans les complexités et les corruptions des nouveaux régimes africains. C'est un regard sans concession sur les promesses non tenues de l'indépendance.",
    imageUrl: findImage('book-3').url,
    imageHint: findImage('book-3').hint,
    purchaseLink: '#',
    featured: false,
  },
  {
    id: '4',
    title: 'Le Ventre de l\'Atlantique',
    author: 'Fatou Diome',
    country: 'Sénégal',
    category: 'Society',
    shortDescription: "L'immigration et le rêve européen vus depuis un village sénégalais.",
    fullDescription:
      "Ce roman explore les espoirs et les réalités de l'émigration à travers la correspondance entre Salie, qui vit en France, et son jeune frère Madické, resté au Sénégal et rêvant de devenir footballeur en Europe. Diome aborde avec humour et sensibilité le poids des attentes familiales et le mirage de l'Occident.",
    imageUrl: findImage('book-4').url,
    imageHint: findImage('book-4').hint,
    purchaseLink: '#',
    featured: true,
  },
  {
    id: '5',
    title: 'Comment le colonialisme a façonné l\'Afrique moderne',
    author: 'Joseph A. Mensah',
    country: 'Ghana',
    category: 'History',
    shortDescription:
      'Un essai accessible sur l’héritage complexe de la colonisation.',
    fullDescription:
      "Cet ouvrage offre une analyse complète des impacts durables du colonialisme sur les structures politiques, économiques et sociales du continent africain. Il examine comment les frontières arbitraires, les systèmes économiques extractifs et les hiérarchies sociales imposées continuent d'influencer l'Afrique contemporaine.",
    imageUrl: findImage('book-5').url,
    imageHint: findImage('book-5').hint,
    purchaseLink: '#',
    featured: false,
  },
  {
    id: '6',
    title: 'Verre Cassé',
    author: 'Alain Mabanckou',
    country: 'Congo-Brazzaville',
    category: 'Culture',
    shortDescription:
      'Les histoires truculentes des piliers de bar d\'un bistrot congolais.',
    fullDescription:
      'Dans un bar nommé "Le Crédit a voyagé", le narrateur, surnommé Verre Cassé, est chargé par son patron d\'écrire les histoires des clients. Le résultat est un récit polyphonique, drôle et poignant, qui capture l\'oralité et la vitalité de la vie urbaine à Pointe-Noire.',
    imageUrl: findImage('book-6').url,
    imageHint: findImage('book-6').hint,
    purchaseLink: '#',
    featured: false,
  },
  {
    id: '7',
    title: 'Ébène',
    author: 'Ryszard Kapuściński',
    country: 'Pologne (auteur)',
    category: 'Geography',
    shortDescription:
      'Le regard d\'un journaliste polonais sur une Afrique en pleine mutation.',
    fullDescription:
      "À travers une série de vignettes et de reportages couvrant plusieurs décennies, Kapuściński livre un portrait intime et personnel du continent. Il ne s'agit pas d'une analyse politique, mais d'une collection d'expériences humaines, de rencontres et d'observations qui donnent vie à la diversité et à la complexité de l'Afrique.",
    imageUrl: findImage('book-7').url,
    imageHint: findImage('book-7').hint,
    purchaseLink: '#',
    featured: false,
  },
  {
    id: '8',
    title: 'Le Pagne noir',
    author: 'Bernard Dadié',
    country: "Côte d'Ivoire",
    category: 'Culture',
    shortDescription: 'Un recueil de contes et légendes traditionnels africains.',
    fullDescription:
      "Bernard Dadié, l'un des pères de la littérature ivoirienne, a rassemblé dans ce volume des contes populaires de la tradition orale. Ces récits, peuplés d'animaux malicieux et de personnages sages, transmettent la morale et la vision du monde du peuple Agni.",
    imageUrl: findImage('book-8').url,
    imageHint: findImage('book-8').hint,
    purchaseLink: '#',
    featured: false,
  },
  {
    id: '9',
    title: 'La Géopolitique de l\'Afrique',
    author: 'Pauline Poupart',
    country: 'France (auteur)',
    category: 'Politics',
    shortDescription:
      'Clés de lecture pour comprendre les enjeux stratégiques du continent.',
    fullDescription:
      "Cet ouvrage de référence analyse les dynamiques de pouvoir, les conflits régionaux, les ressources naturelles et les nouvelles influences (comme celle de la Chine) qui façonnent la géopolitique africaine au XXIe siècle. Un outil indispensable pour décrypter l'actualité complexe du continent.",
    imageUrl: findImage('book-9').url,
    imageHint: findImage('book-9').hint,
    purchaseLink: '#',
    featured: false,
  },
  {
    id: '10',
    title: 'Afropean: Notes from Black Europe',
    author: 'Johny Pitts',
    country: 'Royaume-Uni (auteur)',
    category: 'Society',
    shortDescription:
      "Un voyage à la découverte des identités noires en Europe.",
    fullDescription:
      "L'auteur explore les communautés noires à travers l'Europe, de Sheffield à Paris, en passant par Lisbonne et Moscou. Ce livre mêle reportage, histoire et réflexion personnelle pour peindre un tableau nuancé de l'expérience 'afropéenne', loin des clichés et des récits simplistes.",
    imageUrl: findImage('book-10').url,
    imageHint: findImage('book-10').hint,
    purchaseLink: '#',
    featured: true,
  },
  {
    id: '11',
    title: 'Sankara, un révolutionnaire visionnaire',
    author: 'Bruno Jaffré',
    country: 'Burkina Faso',
    category: 'History',
    shortDescription:
      'La biographie de référence du leader burkinabé Thomas Sankara.',
    fullDescription:
      "Cette biographie détaillée retrace le parcours de Thomas Sankara, de son ascension au pouvoir à son assassinat. L'auteur analyse sa politique révolutionnaire, ses discours panafricanistes et son héritage durable, qui continue d'inspirer les jeunes générations à travers le continent.",
    imageUrl: findImage('book-11').url,
    imageHint: findImage('book-11').hint,
    purchaseLink: '#',
    featured: false,
  },
  {
    id: '12',
    title: 'Voyage au Congo',
    author: 'André Gide',
    country: 'France (auteur)',
    category: 'Geography',
    shortDescription:
      'Un carnet de voyage critique sur les conditions dans le Congo colonial.',
    fullDescription:
      "Publié en 1927, ce récit de voyage d'André Gide a eu un impact considérable en dénonçant les abus du système colonial français au Congo. Le livre documente l'exploitation brutale des populations locales par les compagnies concessionnaires, provoquant un débat public en France.",
    imageUrl: findImage('book-12').url,
    imageHint: findImage('book-12').hint,
    purchaseLink: '#',
    featured: false,
  },
];
