import { useEffect, useState } from "react";

import Modal from "../../../components/ui/Modal";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";

type Props = {
    open: boolean;
    vehicleName: string;
    loading?: boolean;
    onClose: () => void;
    onSubmit: (quantity: number) => void;
};

export default function RestockModal({
    open,
    vehicleName,
    loading = false,
    onClose,
    onSubmit,
}: Props) {
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        if (open) {
            setQuantity(1);
        }
    }, [open]);

    return (
        <Modal
            open={open}
            title="Restock Vehicle"
            onClose={onClose}
        >
            <div className="space-y-5">
                <div>
                    <p className="text-sm text-gray-500">
                        Vehicle
                    </p>

                    <p className="font-medium">
                        {vehicleName}
                    </p>
                </div>

                <Input
                    label="Quantity"
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) =>
                        setQuantity(Number(e.target.value))
                    }
                />

                <div className="flex justify-end gap-3">
                    <Button
                        variant="secondary"
                        onClick={onClose}
                    >
                        Cancel
                    </Button>

                    <Button
                        loading={loading}
                        onClick={() =>
                            onSubmit(quantity)
                        }
                    >
                        Restock
                    </Button>
                </div>
            </div>
        </Modal>
    );
}