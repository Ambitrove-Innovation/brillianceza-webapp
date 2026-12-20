interface Product {
  id: string;
  name: string;
  price: number;
  category: "tops" | "bottoms" | "accessories";
  images: string[];
  sizes: string[];
  colors: string[];
  fit: "OVERSIZE" | "RELAXED" | null;
  description: string;
  isSoldOut?: boolean;
  isPreOrder?: boolean;
  markdown?: {
    salePrice: number;
    startDate: string;
    endDate: string;
  };
}

interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

type ProductCategory = "all" | "tops" | "bottoms" | "accessories";
