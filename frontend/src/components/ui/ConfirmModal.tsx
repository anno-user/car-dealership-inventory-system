import Button from "./Button";
import Modal from "./Modal";

type Props = {
    open: boolean;
    title: string;
    message: string;
    loading?: boolean;
    onConfirm: () => void;
    onClose: () => void;
};

export default function ConfirmModal({
    open,
    title,
    message,
    loading = false,
    onConfirm,
    onClose,
}: Props) {
    return (
        <Modal
            open={open}
            title={title}
            onClose={onClose}
        >
            <div className="space-y-6">
                <p className="text-gray-600">
                    {message}
                </p>

                <div className="flex justify-end gap-3">
                    <Button
                        variant="secondary"
                        onClick={onClose}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="danger"
                        loading={loading}
                        onClick={onConfirm}
                    >
                        Delete
                    </Button>
                </div>
            </div>
        </Modal>
    );
}