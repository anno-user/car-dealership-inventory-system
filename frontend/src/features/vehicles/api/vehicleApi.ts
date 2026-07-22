import api from "../../../services/api";
import type { Vehicle, VehiclePayload } from "../types";

export const getVehicles = async (): Promise<Vehicle[]> => {
  const response = await api.get("/vehicles/");
  return response.data;
};

export const createVehicle = async (
  data: VehiclePayload
): Promise<Vehicle> => {
  const response = await api.post("/vehicles/", data);
  return response.data;
};

export const updateVehicle = async (
  id: number,
  data: VehiclePayload
): Promise<Vehicle> => {
  const response = await api.put(`/vehicles/${id}/`, data);
  return response.data;
};

export const deleteVehicle = async (id: number) => {
  await api.delete(`/vehicles/${id}/`);
};

export const purchaseVehicle = async (id: number) => {
    const response = await api.post(`/vehicles/${id}/purchase/`);
    return response.data;
};

export const restockVehicle = async (
    id: number,
    quantity: number
) => {
    const response = await api.post(
        `/vehicles/${id}/restock/`,
        {
            quantity,
        }
    );

    return response.data;
};