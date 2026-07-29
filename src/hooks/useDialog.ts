import { useContext } from 'react';
import { DialogContext } from '../contexts/DialogContext/DialogContext';

export const useDialogContext = () => {
  const useDialog = useContext(DialogContext);

  return useDialog;
};
