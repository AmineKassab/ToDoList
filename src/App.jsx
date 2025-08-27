
import './App.css'
import TodoList from './components/TodoList'
import { createTheme, ThemeProvider} from '@mui/material/styles';
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';
import { TodosContext } from './contexts/todosContext';
import { ToastContext } from './contexts/ToastContext';
import SnackBar from './components/snackBar';



const initialTodos=[
    {
        id:uuidv4(),
        title:"Read a book",
        details:"yes enginner your dream is bigger",
        isCompleted:false,
    },
    {
        id:uuidv4(),
        title:"Read a book",
        details:"yes enginner your dream is bigger",
        isCompleted:false,
    },
    {
        id:uuidv4(),
        title:"Read a book",
        details:"yes enginner your dream is bigger",
        isCompleted:false,
    },
]



const theme = createTheme({
  typography: {
    fontFamily: ["Montserrat"],
  },
  palette:{
    primary:{
      main:"#880e4f",
    },
    
  }
});

function App() {
  const [open, setOpen] = useState(false);
  const [todos,setTodos]=useState(initialTodos);
  const [message,setMessage]=useState("");
  function showHideToast(message){
  setOpen(true);
  setMessage(message);
  setTimeout(()=>{
    setOpen(false);
  },5000);
  }

  function handleSnackClose(){
    setOpen(false);
  }
  return (
    <ThemeProvider theme={theme}>

      <ToastContext.Provider value={{showHideToast:showHideToast , handleSnackClose:handleSnackClose}}>
        <div className="App" style={{display:"flex", justifyContent:"center",alignItems:"center"}}>
          <SnackBar open={open} message={message} />
          <TodosContext.Provider value={{todos:todos , setTodos:setTodos}}>
              <TodoList />
          </TodosContext.Provider>
        </div>
      </ToastContext.Provider>
    </ThemeProvider>
    
  );
}

export default App
