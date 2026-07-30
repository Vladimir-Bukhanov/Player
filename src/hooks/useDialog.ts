import { useContext } from 'react';
import { DialogContext } from '../contexts/DialogContext/DialogContext';

export const useDialogContext = () => useContext(DialogContext);
