import { Card, Pagination, Spin } from "antd";
import { useState } from "react";
import useDebounce from "../hooks/useDebounce";
import { useProducts } from "../hooks/useProducts";
import Filters from "../components/product/Filters";

const Dashboard = () => {
  const [filters, setFilters] = useState({
    page: 1,
    limit: 12,
    search: "",
    category: "",
    minPrice: 0,
    maxPrice: 3000,
  });

  const debouncedSearch = useDebounce(filters.search, 500);

  const finalFilters = {
    ...filters,
    search: debouncedSearch,
  };

  const { data, loading, total, categories, error } = useProducts(finalFilters);

  const updateFilter = (key: string, value: any) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: 1,
    }));
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spin size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 text-center text-red-600">
        Failed to load products. Please refresh the page.
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold">Products</h2>
      <Filters
        filters={filters}
        categories={categories}
        onChange={updateFilter}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {data.length === 0 ? (
          <div className="col-span-full py-12 text-center text-gray-500">
            No products found for the selected category or filters.
          </div>
        ) : (
          data.map((item) => (
            <Card
              key={item.id}
              hoverable
              cover={
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-52 object-cover"
                />
              }
            >
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-gray-500">
                Price: <span className="text-black">${item.price}</span>
              </p>
              <p className="text-gray-500">
                Brand: <span className="text-black">{item.brand}</span>
              </p>
              <p className="text-gray-500">
                Category: <span className="text-black">{item.category}</span>
              </p>
            </Card>
          ))
        )}
      </div>

      <div className="mt-8 flex justify-center">
        <Pagination
          current={filters.page}
          total={total}
          pageSize={filters.limit}
          onChange={(value) => setFilters((prev) => ({ ...prev, page: value }))}
          showSizeChanger={false}
        />
      </div>
    </div>
  );
};

export default Dashboard;
