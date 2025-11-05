

import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';

import SendIcon from '@mui/icons-material/Send';


export default function ButtonUI(){
    return(
        <>
            <h2>Buttons</h2>
            <Button variant="text">Button1</Button>


            <Button variant="contained" color='error'>Button2</Button>
            <Button variant="contained" color="success" size="small">Button2</Button>


            <Button variant="outlined">Outlined</Button>

            {/* disabled */}
            <Button variant="contained" disabled> Disable Button</Button>

              <Button variant="outlined" startIcon={<DeleteIcon />} > Delete </Button>


        </>
    );
}