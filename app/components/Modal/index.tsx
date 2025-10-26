"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import styles from "./Modal.module.css";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  variant?: "video" | "default";
};

const Modal = ({ isOpen, onClose, children, variant = 'default' }: ModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const modalBoxClasses = [
    styles.modalBox,
    variant === "video" ? styles.video : "",
  ].join(" ");

  return createPortal(
    <div className={styles.modal}>
      <div ref={modalRef} className={modalBoxClasses}>
        <form method="dialog">
          <button
            className="btn btn-sm btn-circle absolute right-0 top-0"
            onClick={onClose}
          >
            ✕
          </button>
        </form>
        {children}
      </div>
    </div>,
    document.body
  );
};

export default Modal;