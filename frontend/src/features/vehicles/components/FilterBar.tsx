import Button from "../../../components/ui/Button";
import Select from "../../../components/ui/Select";

type Props = {
    category: string;
    stock: string;
    sort: string;

    onCategoryChange: (value: string) => void;
    onStockChange: (value: string) => void;
    onSortChange: (value: string) => void;
    onReset: () => void;
};

export default function FilterBar({
    category,
    stock,
    sort,
    onCategoryChange,
    onStockChange,
    onSortChange,
    onReset,
}: Props) {
    return (
        <div className="mb-6 flex flex-wrap items-end gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

            <Select
                label="Category"
                value={category}
                onChange={(e) =>
                    onCategoryChange(e.target.value)
                }
                className="min-w-44"
            >
                <option value="">All Categories</option>
                <option value="SUV">SUV</option>
                <option value="SEDAN">Sedan</option>
                <option value="HATCHBACK">Hatchback</option>
                <option value="TRUCK">Truck</option>
                <option value="SPORTS">Sports</option>
            </Select>

            <Select
                label="Stock"
                value={stock}
                onChange={(e) =>
                    onStockChange(e.target.value)
                }
                className="min-w-44"
            >
                <option value="">All Stock</option>
                <option value="IN_STOCK">In Stock</option>
                <option value="LOW_STOCK">Low Stock</option>
                <option value="OUT_OF_STOCK">Out of Stock</option>
            </Select>

            <Select
                label="Sort By"
                value={sort}
                onChange={(e) =>
                    onSortChange(e.target.value)
                }
                className="min-w-52"
            >
                <option value="">Default</option>
                <option value="MAKE_ASC">Make (A-Z)</option>
                <option value="MAKE_DESC">Make (Z-A)</option>
                <option value="PRICE_ASC">Price (Low → High)</option>
                <option value="PRICE_DESC">Price (High → Low)</option>
                <option value="QUANTITY_ASC">Quantity (Low → High)</option>
                <option value="QUANTITY_DESC">Quantity (High → Low)</option>
            </Select>

            <div className="flex flex-1 justify-end">
                <Button
                    variant="secondary"
                    onClick={onReset}
                >
                    Reset Filters
                </Button>
            </div>
        </div>
    );
}