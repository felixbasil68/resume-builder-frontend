import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';


function Header() {
    return (
        <>
            <Box sx={{ flexGrow: 1 }}>
                <AppBar position="static">
                    <Toolbar>
                        <IconButton
                            size="large"
                            edge="start"
                            color="inherit"
                            aria-label="menu"
                            sx={{ mr: 2 }}
                        >
                            <MenuIcon />
                        </IconButton>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                            RBuilder
                        </Typography>
                        <Box sx={{ display: "flex", gap: "30px" }}>
                            <Typography color="inherit">About</Typography>
                            <Link to={"/history"} style={{ textDecoration: "none", color: "white" }}><Typography color="inherit">History</Typography></Link>
                        </Box >
                    </Toolbar>
                </AppBar>
            </Box>
        </>
    )
}

export default Header