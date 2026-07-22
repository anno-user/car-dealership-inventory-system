export type VehicleCategory =
    | "SUV"
    | "SEDAN"
    | "HATCHBACK"
    | "TRUCK"
    | "SPORTS";

export interface Vehicle {
    id: number;
    make: string;
    model: string;
    category: VehicleCategory;
    price: string;
    quantity: number;
}

export interface VehiclePayload {
    make: string;
    model: string;
    category: VehicleCategory;
    price: string;
    quantity: number;
}