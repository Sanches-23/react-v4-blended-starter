import { X } from "lucide-react";
import styles from "./Modal.module.css";
import { createPortal } from "react-dom";
import { useEffect } from "react";

type ModalProps = {
    children: React.ReactNode;
    onClose: () => void;
};

export function Modal({ children, onClose }: ModalProps) {
    const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
        if (event.currentTarget === event.target) {
            onClose();
        }
    };

    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
        };
    }, [onClose]);

    return createPortal(
        <div className={styles.backdrop} onClick={handleBackdropClick}>
            <div className={styles.modal} role="dialog" aria-modal="true">
                <button
                    type="button"
                    className={styles.closeButton}
                    aria-label="Close modal"
                    autoFocus
                    onClick={() => onClose()}
                >
                    <X size={24} />
                </button>
                {children}
            </div>
        </div>,
        document.body
    );
}
