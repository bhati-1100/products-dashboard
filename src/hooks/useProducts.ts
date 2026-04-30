import { useQuery } from "@tanstack/react-query";
import {
  getProducts,
  getCategories,
} from "../api/productApi";

import type {
  Category,
  Product,
} from "../features/products/types";

type FiltersType = {
  page: number;
  limit: number;
  search: string;
  category: string;
  minPrice: number;
  maxPrice: number;
};

export const useProducts = (
  filters: FiltersType
) => {
  const {
    data: productsResponse,
    isLoading,
    isFetching,
    error,
  } = useQuery({
    queryKey: ["products", filters],
    queryFn: () => getProducts(filters),
    staleTime: 1000 * 60 * 5,
    placeholderData: (prev) => prev,
  });

  const {
    data: categories = [],
    isLoading: categoriesLoading,
  } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: getCategories,
    staleTime: Infinity,
  });

  const filteredProducts: Product[] =
    productsResponse?.products?.filter(
      (item) =>
        item.price >= filters.minPrice &&
        item.price <= filters.maxPrice
    ) || [];

  return {
    data: filteredProducts,
    categories,
    total: productsResponse?.total || 0,
    limit: filters.limit,
    loading: isLoading || isFetching,
    categoriesLoading,
    error,
  };
};