export type BookCategory =
  | 'Culture'
  | 'History'
  | 'Politics'
  | 'Society'
  | 'Geography';

export type Book = {
  id: string;
  title: string;
  author: string;
  country: string;
  category: BookCategory;
  shortDescription: string;
  fullDescription: string;
  whatYouWillUnderstand: string;
  imageUrl: string;
  imageHint: string;
  purchaseLink: string;
  featured: boolean;
};
