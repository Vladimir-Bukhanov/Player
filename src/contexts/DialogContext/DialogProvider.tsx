import { useState } from 'react';
import { DialogContext } from './DialogContext';

interface IDialogProvider {
  children: React.ReactNode;
}

export const DialogProvider = ({ children }: IDialogProvider) => {
  const [isOpen, setIsOpen] = useState(false);

  const openDialog = () => setIsOpen(true);
  const closeDialog = () => setIsOpen(false);

  return (
    <DialogContext.Provider value={{ isOpen, openDialog, closeDialog }}>
      {children}
    </DialogContext.Provider>
  );
};
