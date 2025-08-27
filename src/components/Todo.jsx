import * as React from 'react';
import { useState } from 'react';
import Card from '@mui/material/Card';

import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import Grid from '@mui/material/Grid';
import CheckIcon from '@mui/icons-material/Check';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';

import IconButton from '@mui/material/IconButton';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { useContext } from 'react';
import { TodosContext } from '../contexts/todosContext';
import { ToastContext } from '../contexts/ToastContext';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';

export default function Todo({todo}) {
  const {todos,setTodos}=useContext(TodosContext);
  const {showHideToast}=useContext(ToastContext);

  function handleCheckClick(){
    const updatedtodos = todos.map((t)=>{
        if(t.id == todo.id){
            t.isCompleted = !t.isCompleted
        }
        return t  ;
    })
    setTodos(updatedtodos);
    localStorage.setItem("todos",JSON.stringify(updatedtodos));
    if(todo.isCompleted){
        showHideToast("This task is marked as completed!")
    }else{
        showHideToast("You marked this task as not completed!")
    }
    
  }

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleDeleteClick = () => {
    setShowDeleteDialog(true);
  };

  const handleCloseDeleteDialog = () => {
    setShowDeleteDialog(false);
  };

  function handleDeleteConfirm(){
    const newtodos = todos.filter((t)=>{
        return(todo.id != t.id)
    })
    setTodos(newtodos);
    localStorage.setItem("todos",JSON.stringify(newtodos));
    showHideToast("Your Task has been deleted sucessfully!");
  }


  const [showEditDialog, setShowEditDialog] = useState(false);
  const [updatedtodo,setUpdatedtodo]=useState({title:todo.title,details:todo.details});
  const handleEditClick = () => {
    setShowEditDialog(true);
  };

  const handleCloseEditDialog = () => {
    setShowEditDialog(false);
  };
  function handleEditConfirm(){
    const newtodos = todos.map((t)=>{
        if(todo.id == t.id){
            return({...t,title:updatedtodo.title,details:updatedtodo.details})
        }else{
            return t
        }
    })
    setTodos(newtodos);

    setShowEditDialog(false);
    localStorage.setItem("todos",JSON.stringify(newtodos));
    showHideToast("Your Task has been updated sucessfully!");
  }
  
  return (
    <>
        {/* delete DIALOG */}
        <Dialog
        open={showDeleteDialog}
        onClose={handleCloseDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        >
            <DialogTitle id="alert-dialog-title">
            {"Are you sure to delete this task ?"}
            </DialogTitle>
            <DialogContent>
            <DialogContentText id="alert-dialog-description">
                Let Google help apps determine location. This means sending anonymous
                location data to Google, even when no apps are running.
            </DialogContentText>
            </DialogContent>
            <DialogActions>
            <Button onClick={handleCloseDeleteDialog}>Cancel</Button>
            <Button onClick={handleDeleteConfirm} autoFocus>
                Yes , delete task
            </Button>
            </DialogActions>
      </Dialog>
        {/*===== delete DIALOG ====*/}
        {/* Update DIALOG */}
        <Dialog open={showEditDialog} onClose={handleCloseEditDialog}>
            <DialogTitle>Update Task</DialogTitle>
            <DialogContent sx={{ paddingBottom: 0 }}>
            
            <form >
                <TextField
                autoFocus
                required
                margin="dense"
                id="name"
                name="email"
                label="Task title"
                fullWidth
                variant="standard"
                value={updatedtodo.title}
                onChange={(e)=>{setUpdatedtodo({...updatedtodo,title:e.target.value})}}
                />
                <TextField
                autoFocus
                required
                margin="dense"
                id="name"
                name="email"
                label="Task details"
                
                fullWidth
                variant="standard"
                value={updatedtodo.details}
                onChange={(e)=>{setUpdatedtodo({...updatedtodo,details:e.target.value})}}
                />
                <DialogActions>
                <Button onClick={handleCloseEditDialog}>Cancel</Button>
                <Button onClick={handleEditConfirm} >Edit</Button>
                </DialogActions>
            </form>
            </DialogContent>
        </Dialog>
        {/*======= Update DIALOG  ==========*/}
        <Card sx={{ minWidth: 275 , marginTop:5,backgroundColor:"#c3e1f34b" }} className={"todoCard"} > 
            <CardContent>
                <Grid container spacing={2}>
                    <Grid size={8}>
                        <Typography  variant='h5' gutterBottom sx={{ textAlign:"left", textDecoration: todo.isCompleted ? "line-through" : "none" }} >
                            {todo.title}
                        </Typography>
                        <Typography variant='h6' gutterBottom sx={{ textAlign:"left" }} >
                            {todo.details}
                        </Typography>
                    </Grid>
                    <Grid size={4} style={{display:"flex",justifyContent:"space-around",alignItems:"center"}}>
                        <IconButton onClick={()=>{handleCheckClick()}} className={"iconButton"} style={{color: todo.isCompleted ? "white" :"#8bc34a"   ,backgroundColor: todo.isCompleted ?"#8bc34a" : "white" ,border:"3px solid #8bc34a "}} aria-label="check">
                            <CheckIcon />
                        </IconButton>
                        <IconButton onClick={handleEditClick}  className={"iconButton"} aria-label="edit" style={{color:"#1769aa",backgroundColor:"white",border:"3px solid #1769aa "}}>
                            <EditOutlinedIcon />
                        </IconButton>
                        <IconButton onClick={handleDeleteClick} className={"iconButton"} aria-label="delete"  style={{color:"#b23c17",backgroundColor:"white",border:"3px solid #b23c17 "}}>
                            <DeleteOutlineOutlinedIcon />
                        </IconButton>
                        
                    </Grid>
                    
                </Grid>
                
                
                
            </CardContent>
            
        </Card>
    </>
    
  );
}