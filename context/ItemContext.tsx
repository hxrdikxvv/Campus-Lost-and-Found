import React, { createContext, useState, ReactNode } from 'react';
import { Item, ItemType, Category } from '../types';

interface ItemContextType {
  items: Item[];
  addItem: (item: Omit<Item, 'id'>) => void;
}

// Initial dummy data
const initialItems: Item[] = [
  {
    id: '1',
    name: 'Lost: Black Jansport Backpack',
    description: 'Lost my black Jansport backpack, probably in the library main reading room. It contains a Macbook Pro 13" with stickers on the lid, and my physics textbook.',
    category: Category.ELECTRONICS,
    location: 'Main Library, 2nd Floor',
    date: '2024-05-15',
    contactName: 'Alice Johnson',
    contactInfo: 'alice.j@university.edu',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98e36597a829?q=80&w=1000&auto=format&fit=crop',
    type: ItemType.LOST,
  },
  {
    id: '2',
    name: 'Found: Blue Hydroflask Water Bottle',
    description: 'Found a blue Hydroflask water bottle near the gym entrance. It has a "Save the Turtles" sticker on it. It\'s full of water.',
    category: Category.OTHER,
    location: 'University Gym Entrance',
    date: '2024-05-16',
    contactName: 'Security Office',
    contactInfo: 'Please visit the security office in the student union building to claim.',
    imageUrl: 'https://images.unsplash.com/photo-1602143407151-247e163d35ac?q=80&w=1000&auto=format&fit=crop',
    type: ItemType.FOUND,
  },
  {
    id: '3',
    name: 'Lost: iPhone 13 in a clear case',
    description: 'I believe I left my iPhone 13 on a table at the campus coffee shop. It\'s in a clear case with a picture of a cat inside. The lock screen is a picture of the Grand Canyon.',
    category: Category.ELECTRONICS,
    location: 'Campus Coffee Shop',
    date: '2024-05-14',
    contactName: 'Bob Williams',
    contactInfo: 'bob.w@university.edu or call (111) 222-3333',
    imageUrl: 'https://images.unsplash.com/photo-1633423589983-52c5a57a86b2?q=80&w=1000&auto=format&fit=crop',
    type: ItemType.LOST,
  },
  {
    id: '4',
    name: 'Found: University ID Card',
    description: 'Found a student ID card on the ground near the science building. The name on the card is "Charlie Brown".',
    category: Category.ID_CARDS,
    location: 'Outside Science Building',
    date: '2024-05-16',
    contactName: 'Campus Info Desk',
    contactInfo: 'ID is being held at the main campus info desk.',
    imageUrl: null,
    type: ItemType.FOUND,
  },
    {
    id: '5',
    name: 'Found: A pair of Ray-Ban sunglasses',
    description: 'Found a pair of black Ray-Ban Wayfarer sunglasses left on a bench in the main quad. They are in a black case.',
    category: Category.CLOTHING,
    location: 'Main Quad Bench',
    date: '2024-05-16',
    contactName: 'Campus Security',
    contactInfo: 'Contact campus security at (123) 456-7890 to identify and claim.',
    imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000&auto=format&fit=crop',
    type: ItemType.FOUND,
  },
  {
    id: '6',
    name: 'Lost: Keys on a red lanyard',
    description: 'Lost a set of keys on a red university-branded lanyard. Has a car key, a house key, and a small bottle opener. Possibly dropped on the path between the arts building and the parking garage.',
    category: Category.OTHER,
    location: 'Path between Arts Building and Parking Garage',
    date: '2024-05-15',
    contactName: 'Diana Prince',
    contactInfo: 'diana.p@university.edu',
    imageUrl: null,
    type: ItemType.LOST,
  },
];

const generateId = () => `${Date.now()}-${Math.floor(Math.random() * 1000)}`;

export const ItemContext = createContext<ItemContextType | undefined>(undefined);

export const ItemProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<Item[]>(initialItems);

  const addItem = (itemToAdd: Omit<Item, 'id'>) => {
    const newItem: Item = {
      ...itemToAdd,
      id: generateId(),
    };
    setItems(prevItems => [newItem, ...prevItems]);
  };

  return (
    <ItemContext.Provider value={{ items, addItem }}>
      {children}
    </ItemContext.Provider>
  );
};
