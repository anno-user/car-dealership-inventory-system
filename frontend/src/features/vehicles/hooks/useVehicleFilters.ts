import { useMemo } from "react";

import type { Vehicle } from "../types";

type Params = {
    vehicles: Vehicle[];
    search: string;
    category: string;
    stock: string;
    sort: string;
};

export function useVehicleFilters({
    vehicles,
    search,
    category,
    stock,
    sort,
}: Params) {
    return useMemo(() => {
        let filtered = [...vehicles];

        // Search
        if (search) {
            filtered = filtered.filter((vehicle) =>
                `${vehicle.make} ${vehicle.model}`
                    .toLowerCase()
                    .includes(search.toLowerCase())
            );
        }

        // Category
        if (category) {
            filtered = filtered.filter(
                (vehicle) =>
                    vehicle.category === category
            );
        }

        // Stock
        if (stock === "IN_STOCK") {
            filtered = filtered.filter(
                (vehicle) => vehicle.quantity > 5
            );
        }

        if (stock === "LOW_STOCK") {
            filtered = filtered.filter(
                (vehicle) =>
                    vehicle.quantity > 0 &&
                    vehicle.quantity <= 5
            );
        }

        if (stock === "OUT_OF_STOCK") {
            filtered = filtered.filter(
                (vehicle) => vehicle.quantity === 0
            );
        }

        // Sorting
        switch (sort) {
            case "PRICE_ASC":
                filtered.sort(
                    (a, b) => Number(a.price) - Number(b.price)
                );
                break;

            case "PRICE_DESC":
                filtered.sort(
                    (a, b) => Number(b.price) - Number(a.price)
                );
                break;

            case "QUANTITY_ASC":
                filtered.sort(
                    (a, b) => a.quantity - b.quantity
                );
                break;

            case "QUANTITY_DESC":
                filtered.sort(
                    (a, b) => b.quantity - a.quantity
                );
                break;

            case "MAKE_ASC":
                filtered.sort((a, b) =>
                    a.make.localeCompare(b.make)
                );
                break;

            case "MAKE_DESC":
                filtered.sort((a, b) =>
                    b.make.localeCompare(a.make)
                );
                break;
        }

        return filtered;
    }, [
        vehicles,
        search,
        category,
        stock,
        sort,
    ]);
}