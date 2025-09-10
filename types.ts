
export enum ItemType {
  LOST = 'Lost',
  FOUND = 'Found',
}

export enum Category {
  ELECTRONICS = 'Electronics',
  BOOKS = 'Books',
  CLOTHING = 'Clothing',
  ID_CARDS = 'ID Cards',
  OTHER = 'Other',
}

export interface Item {
  id: string;
  name: string;
  description: string;
  category: Category;
  location: string;
  date: string; // Storing date as string for simplicity, e.g., 'YYYY-MM-DD'
  contactName: string;
  contactInfo: string;
  imageUrl: string | null;
  type: ItemType;
}
