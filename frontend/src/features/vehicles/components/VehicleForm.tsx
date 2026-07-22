import { useEffect, useState } from "react";
import type { VehiclePayload } from "../types";

type Props = {
  initialData?: VehiclePayload;
  onSubmit: (data: VehiclePayload) => void;
  buttonText?: string;
};

export default function VehicleForm({initialData,onSubmit,buttonText,}: Props) {
  const [form, setForm] = useState<VehiclePayload>(
      initialData ?? {
        make: "",
        model: "",
        category: "SUV",
        price: "",
        quantity: 0,
      }
    );
    useEffect(() => {
      if (initialData) {
        setForm(initialData);
      }
    }, [initialData]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      style={{ marginBottom: 24 }}
    >
      <input
        placeholder="Make"
        value={form.make}
        onChange={(e) =>
          setForm({ ...form, make: e.target.value })
        }
      />

      <input
        placeholder="Model"
        value={form.model}
        onChange={(e) =>
          setForm({ ...form, model: e.target.value })
        }
      />

      <select
        value={form.category}
        onChange={(e) =>
          setForm({
            ...form,
            category: e.target.value as VehiclePayload["category"],
          })
        }
      >
        <option value="SUV">SUV</option>
        <option value="SEDAN">SEDAN</option>
        <option value="HATCHBACK">HATCHBACK</option>
        <option value="TRUCK">TRUCK</option>
        <option value="SPORTS">SPORTS</option>
      </select>

      <input
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={(e) =>
          setForm({ ...form, price: e.target.value })
        }
      />

      <input
        type="number"
        placeholder="Quantity"
        value={form.quantity}
        onChange={(e) =>
          setForm({
            ...form,
            quantity: Number(e.target.value),
          })
        }
      />

      <button type="submit">
          {buttonText ?? "Add Vehicle"}
        </button>
    </form>
  );
}