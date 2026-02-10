import * as React from "react";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { editUser, getDataUserEdit } from "../actions/user";

export default function UserEditDialog({
    open,
    handleClose,
    dataUser,
    selectedId,
}) {
    const [loading, setLoading] = React.useState(false);
    const [username, setUsername] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [role_code, setRoleCode] = React.useState("USR");
    const [snackbarOpen, setSnackbarOpen] = React.useState(false);
    const [snackbarMessage, setSnackbarMessage] = React.useState("");

    React.useEffect(() => {
        async function fetchData() {
            const response = await getDataUserEdit(selectedId);
            setUsername(response?.existingUser?.[0]?.username);
            setEmail(response?.existingUser?.[0]?.email);
            setPassword(response?.existingUser?.[0]?.password);
            setRoleCode(response?.existingUser?.[0]?.role_code);
        }
        if (selectedId) {
            fetchData();
        }
    }, [selectedId]);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        const response = await editUser(
            selectedId,
            username,
            email,
            password,
            role_code,
            dataUser.username,
            dataUser.role_code,
        );
        if (response.status === 200) {
            setUsername("");
            setEmail("");
            setPassword("");
            setRoleCode("USR");
            handleClose();
            setSnackbarOpen(true);
            setSnackbarMessage(response.message);
            window.location.reload();
        } else {
            setSnackbarOpen(true);
            setSnackbarMessage(response.data.message);
        }
        setLoading(false);
    };

    return (
        <React.Fragment>
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={3000}
                onClose={() => setSnackbarOpen(false)}
                anchorOrigin={{ vertical: "top", horizontal: "center" }}
            >
                <Alert
                    onClose={() => setSnackbarOpen(false)}
                    severity="info"
                    variant="filled"
                    sx={{ width: "100%" }}
                >
                    {snackbarMessage}
                </Alert>
            </Snackbar>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Edit User</DialogTitle>
                <DialogContent>
                    <DialogContentText sx={{ mb: 2 }}>
                        Please fill in the form below to edit the user.
                    </DialogContentText>
                    <Box
                        id="user-edit-form"
                        component="form"
                        onSubmit={handleSubmit}
                        noValidate
                        autoComplete="off"
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            width: "100%",
                            gap: 2,
                        }}
                    >
                        <FormControl>
                            <FormLabel htmlFor="username">Username</FormLabel>
                            <TextField
                                id="username"
                                name="username"
                                type="text"
                                placeholder="username"
                                onChange={(e) => setUsername(e.target.value)}
                                value={username}
                                autoFocus
                                fullWidth
                                variant="outlined"
                            />
                        </FormControl>
                        <FormControl>
                            <FormLabel htmlFor="email">Email</FormLabel>
                            <TextField
                                id="email"
                                name="email"
                                type="email"
                                placeholder="email"
                                onChange={(e) => setEmail(e.target.value)}
                                value={email}
                                fullWidth
                                variant="outlined"
                            />
                        </FormControl>
                        <FormControl>
                            <FormLabel htmlFor="password">Password</FormLabel>
                            <TextField
                                id="password"
                                name="password"
                                type="password"
                                placeholder="••••••••"
                                onChange={(e) => setPassword(e.target.value)}
                                value={password}
                                fullWidth
                                variant="outlined"
                            />
                        </FormControl>
                        <FormControl>
                            <FormLabel>Role Code</FormLabel>
                            <Select
                                value={role_code}
                                onChange={(e) => setRoleCode(e.target.value)}
                            >
                                <MenuItem value="USR">User</MenuItem>
                                <MenuItem value="SADM">Super Admin</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button
                        variant="contained"
                        type="submit"
                        form="user-edit-form"
                        color="success"
                        disabled={loading}
                    >
                        {loading ? "Editing..." : "Edit User"}
                    </Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
}
