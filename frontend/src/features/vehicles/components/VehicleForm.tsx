import { useEffect, useState } from "react";

import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";

import type { VehiclePayload } from "../types";

type Props = {
    initialData?: VehiclePayload;
    onSubmit: (data: VehiclePayload) => void;
    buttonText?: string;
};

export default function VehicleForm({
    initialData,
    onSubmit,
    buttonText,
}: Props) {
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
            className="space-y-6"
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit(form);
            }}
        >
            <div className="grid grid-cols-2 gap-5">
                <Input
                    label="Make"
                    placeholder="Toyota"
                    value={form.make}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            make: e.target.value,
                        })
                    }
                />

                <Input
                    label="Model"
                    placeholder="Fortuner"
                    value={form.model}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            model: e.target.value,
                        })
                    }
                />

                <Select
                    label="Category"
                    value={form.category}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            category:
                                e.target.value as VehiclePayload["category"],
                        })
                    }
                >
                    <option>SUV</option>
                    <option>SEDAN</option>
                    <option>HATCHBACK</option>
                    <option>TRUCK</option>
                    <option>SPORTS</option>
                </Select>

                <Input
                    label="Price"
                    type="number"
                    placeholder="4500000"
                    value={form.price}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            price: e.target.value,
                        })
                    }
                />

                <Input
                    label="Quantity"
                    type="number"
                    placeholder="5"
                    value={form.quantity}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            quantity: Number(e.target.value),
                        })
                    }
                />
            </div>

            <div className="flex justify-end gap-3 border-t pt-5">
                <Button
                    type="submit"
                    className="bg-black hover:bg-gray-800"
                >
                    {buttonText ?? "Save Vehicle"}
                </Button>
            </div>
        </form>
    );
}