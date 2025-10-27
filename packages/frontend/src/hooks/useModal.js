import { useState, useEffect } from "react";

export function useModal(initialState) {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState(initialState);

  useEffect(() => {
    if (isOpen) setDraft(initialState);
  }, [isOpen, initialState]);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  return {
    isOpen,
    open,
    close,
    draft,
    setDraft,
  };
}
