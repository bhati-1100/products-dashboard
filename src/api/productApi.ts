import axiosInstance from "./axiosInstance";
import type { ProductResponse } from "../features/products/types";

type FiltersType = {
  page: number;
  limit: number;
  search?: string;
  category?: string;
};

export const getProducts = async (
  filters: FiltersType
): Promise<ProductResponse> => {
  const {
    page,
    limit,
    search,
    category,
  } = filters;

  const skip = (page - 1) * limit;

  let url = "/products";

  if (search) {
    url = "/products/search";
  }

  if (category) {
    url = `/products/category/${category}`;
  }

  const params: Record<string, string | number> = {
    limit,
    skip,
  };

  if (search && !category) {
    params.q = search;
  }

  const response = await axiosInstance.get(url, {
    params,
  });

  return response.data;
};

export const getCategories = async () => {
  const response = await axiosInstance.get(
    "/products/categories"
  );

  return response.data;
};