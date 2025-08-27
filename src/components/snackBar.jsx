import * as React from 'react';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { useContext } from 'react';
import { ToastContext } from '../contexts/ToastContext';

export default function SnackBar({open,message}) {
  

  const {handleSnackClose}=useContext(ToastContext)
  

  return (
    <div>
      
      <Snackbar onClose={handleSnackClose}  open={open} autoHideDuration={6000} >
        <Alert
          onClose={handleSnackClose}
          severity="success"
          variant="filled"
          sx={{ width: '100%' }}
        >
          {message}
        </Alert>
      </Snackbar>
    </div>
  );
}