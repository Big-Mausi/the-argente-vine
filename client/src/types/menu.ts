import type { createMenuItem } from "../services/api";

export type MenuCategory = "Starters" | "Main Course" | "Desserts" | "Drinks";

export type MenuMediaType = "IMAGE" | "VIDEO";

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  mediaUrl: string;
  mediaPublicId: string | null;
  mediaType: MenuMediaType;
  alt: string;
  category: MenuCategory;
  isAvailable: boolean;
  isFeatured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export type createMenuItem = {
  name: string;
  description: string;
  price: number;
  alt: string;
  category: MenuCategory;
  isAvailable: boolean;
  isFeatured: boolean;
  sortOrder: number;
  media?: File;
};

export type updateMenuItem = Partial<createMenuItem>;
