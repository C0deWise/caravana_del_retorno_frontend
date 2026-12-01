"use client";

import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { useEffect, useId } from "react";

const modalStack: string[] = [];

function syncBodyScrollLock() {
  if (typeof document === "undefined") return;
  if (modalStack.length > 0) {
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";
  } else {
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
    document.body.style.overscrollBehavior = "";
  }
}

interface AnimatedModalProps {
  readonly isOpen: boolean;
  readonly children: React.ReactNode;
  readonly onBackdropClick?: () => void;
  readonly maxWidth?: string;
}

export function AnimatedModal({
  isOpen,
  children,
  onBackdropClick,
  maxWidth = "max-w-lg",
}: AnimatedModalProps) {
  const modalId = useId();

  useEffect(() => {
    if (!isOpen) return;

    modalStack.push(modalId);
    syncBodyScrollLock();

    return () => {
      const idx = modalStack.lastIndexOf(modalId);
      if (idx !== -1) modalStack.splice(idx, 1);
      syncBodyScrollLock();
    };
  }, [isOpen, modalId]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const isTopModal = modalStack[modalStack.length - 1] === modalId;
      if (e.key === "Escape" && isTopModal) {
        onBackdropClick?.();
      }
    };

    globalThis.addEventListener("keydown", handleKeyDown);
    return () => {
      globalThis.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, modalId, onBackdropClick]);

  if (typeof document === "undefined") return null;

  const modalContent = (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4 backdrop-blur-sm overscroll-contain touch-none"
          onClick={(e) => {
            e.stopPropagation();
            if (e.target === e.currentTarget) {
              onBackdropClick?.();
            }
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`w-full ${maxWidth}`}
            onClick={(e) => e.stopPropagation()}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}
