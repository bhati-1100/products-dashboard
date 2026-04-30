import { Input, Select, Slider } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import type { Category } from "../../features/products/types";

type FiltersProps = {
  filters: {
    search: string;
    category: string;
    minPrice: number;
    maxPrice: number;
  };
  categories: Category[];
  onChange: (key: string, value: any) => void;
};

const Filters = ({ filters, categories, onChange }: FiltersProps) => {
  console.log("Categories in Filters:", categories); // Debug log
  const options = categories.map((item: Category) => ({
    label: item.name,
    value: item.slug,
  }));

  return (
    <div className="mb-6 grid gap-4 md:grid-cols-3">
      {/* Search */}
      <Input
        allowClear
        placeholder="Search products..."
        prefix={<SearchOutlined />}
        value={filters.search}
        onChange={(e) => onChange("search", e.target.value)}
      />

      {/* Category */}
      <Select
        allowClear
        placeholder="Select category"
        value={filters.category || undefined}
        options={options}
        onChange={(value) => onChange("category", value || "")}
        className="w-full"
      />

      {/* Price */}
      <div className="rounded-xl border border-gray-200 bg-white px-4 py-2">
        <p className="mb-1 text-sm font-medium">
          Price: ${filters.minPrice} - ${filters.maxPrice}
        </p>

        <Slider
          range
          min={0}
          max={3000}
          value={[filters.minPrice, filters.maxPrice]}
          onChange={(value) => {
            const [min, max] = value as number[];

            onChange("minPrice", min);
            onChange("maxPrice", max);
          }}
        />
      </div>
    </div>
  );
};

export default Filters;
