import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Todo from './Todo';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';
import { useContext , useEffect ,useMemo} from 'react';
import { TodosContext } from '../contexts/todosContext';
import { ToastContext } from '../contexts/ToastContext';



export default function TodoList() {
  const {todos,setTodos}=useContext(TodosContext);
  const {showHideToast}=useContext(ToastContext);
  const [inputitle,setinputitle]=useState("")
  const [todostype,setTodostype]=useState("all");

  //filtering todos

  const completedTodos = useMemo(()=>{
    return(
        todos.filter((t)=>{
        return(t.isCompleted);
  })
    )
  },[todos]) 
  const nonCompletedTodos = useMemo(()=>{
    return(
        todos.filter((t)=>{
        return(!t.isCompleted);
  })
    )
  },[todos]) 
  
let todosBeRendred = todos ;
if(todostype=="completed"){
    todosBeRendred=completedTodos ;
}else if(todostype=="non-completed"){
    todosBeRendred= nonCompletedTodos ;
}else{
    todosBeRendred=todos;
}

  const todosJsx=todosBeRendred.map((t)=>{
    return(<Todo key={t.id} todo={t} />)
  })
  
  function displayedtodosType(e){
    setTodostype(e.target.value);
  }

  useEffect(()=>{
    const storageTodods=JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storageTodods);
  },[])
  
  function handleAddClick(){
    const newTodo={
        id:uuidv4(),
        title: inputitle,
        details:"",
        isCompleted:false 
    }
    const updatedtodos = [...todos,newTodo];
    setTodos(updatedtodos);
    localStorage.setItem("todos",JSON.stringify(updatedtodos));
    setinputitle("");
    showHideToast("Your Task has been added sucessfully!");
  } 

  return (
    
    <Container sx={{ width: 650}} >
        <Card sx={{ minWidth: 275 }} style={{}}>
            <CardContent>
                <Typography gutterBottom sx={{fontWeight:"bold" }} variant="h2">
                My Tasks
                </Typography>
                <Divider />
                {/* Filter buttons */}
                <ToggleButtonGroup
                onChange={displayedtodosType}
                exclusive
                value={todostype}
                aria-label="text alignment"
                style={{marginTop:"30px"}}
                color='primary'
                >
                    <ToggleButton value="all" aria-label="left aligned">
                        All
                    </ToggleButton>
                    <ToggleButton value="completed" aria-label="centered">
                        Completed
                    </ToggleButton>
                    <ToggleButton value="non-completed" aria-label="right aligned">
                        Pending
                    </ToggleButton>
                    
                </ToggleButtonGroup>
                {/* ====  Filter buttons */}
                {/* all todos */}
                {todosJsx}
                {/*======== all todos */}
                {/* input + addbutton */}
                <Grid container spacing={2} style={{marginTop:"20px"}}>
                    <Grid size={8}>
                       <TextField onChange={(e)=>{setinputitle(e.target.value)}} value={inputitle} style={{width:"100%"}} id="outlined-basic" label="Task title" variant="outlined" /> 
                    </Grid>
                    <Grid size={4} >
                        
                        <Button onClick={()=>{
                            handleAddClick();
                        }} style={{width:"100%" , height:"100%"}} variant="contained" disabled={inputitle.length == 0}>Add</Button>
                        
                    </Grid>
                    
                </Grid>
                {/*========input + addbutton */}
                
            </CardContent>
            
        </Card>
    </Container>
    
  );
}