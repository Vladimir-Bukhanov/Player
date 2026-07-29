import { createContext } from 'react';

interface IDialogContext {
  isOpen: boolean;
  openDialog: () => void;
  closeDialog: () => void;
}

export const DialogContext = createContext<IDialogContext>({
  isOpen: false,
  openDialog: () => {},
  closeDialog: () => {},
});
