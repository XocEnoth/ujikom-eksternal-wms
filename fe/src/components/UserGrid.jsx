import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import AddIcon from "@mui/icons-material/Add";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import UserAddDialog from "./UserAddDialog";
import UserEditDialog from "./UserEditDialog";
import AlertDialog from "./AlertDialog";
import UserDataTable from "./UserDataTable";
import Copyright from "./Copyright";
import { getUsersData, deleteUser } from "../actions/user";
import { formatDateWIB } from "../lib/formatDate";

const columns = [
    { field: "id", headerName: "ID" },
    { field: "username", headerName: "Username" },
    { field: "email", headerName: "Email" },
    { field: "role_code", headerName: "Role" },
    { field: "date_created", headerName: "Date Created" },
    { field: "created_by", headerName: "Created By" },
    { field: "date_updated", headerName: "Date Updated" },
    { field: "updated_by", headerName: "Updated By" },
];

export default function UserGrid({ dataUser }) {
    const [loading, setLoading] = useState(false);
    const [rows, setRows] = useState([]);
    const [selectedId, setSelectedId] = useState(null);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");
    const [addUserDialogOpen, setAddUserDialogOpen] = useState(false);
    const [editUserDialogOpen, setEditUserDialogOpen] = useState(false);
    const [deleteUserDialogOpen, setDeleteUserDialogOpen] = useState(false);

    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            const response = await getUsersData();
            const formattedRows = response?.users.map((user) => ({
                ...user,
                date_created: formatDateWIB(user.date_created),
                date_updated: formatDateWIB(user.date_updated),
            }));
            setRows(formattedRows);
            setLoading(false);
        }
        fetchData();
    }, []);

    async function actionDeleteUser() {
        const response = await deleteUser(selectedId);
        if (response.status === 200) {
            setSnackbarOpen(true);
            setSnackbarMessage(response.message);
            setDeleteUserDialogOpen(false);
            window.location.reload();
        }
    }

    return (
        <>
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

            <UserAddDialog
                open={addUserDialogOpen}
                handleClose={() => setAddUserDialogOpen(false)}
                dataUser={dataUser}
            />

            <UserEditDialog
                open={editUserDialogOpen}
                handleClose={() => setEditUserDialogOpen(false)}
                dataUser={dataUser}
                selectedId={selectedId}
            />

            <AlertDialog
                open={deleteUserDialogOpen}
                handleClose={() => setDeleteUserDialogOpen(false)}
                title="Delete User"
                description="Are you sure you want to delete this user?"
                agreeText="Delete"
                disagreeText="Cancel"
                agreeAction={() => {
                    actionDeleteUser();
                }}
            />

            <Box sx={{ width: "100%", maxWidth: { sm: "100%", md: "1700px" } }}>
                {/* cards */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 2,
                        gap: 2,
                    }}
                    className="flex-col sm:flex-row"
                >
                    <Typography component="h2" variant="h6" sx={{ mb: 2 }}>
                        User Overview
                    </Typography>
                    <Box
                        sx={{ display: "flex", gap: 1 }}
                        className="flex-col sm:flex-row"
                        hidden={dataUser.role_code !== "SADM"}
                    >
                        <Button
                            variant="outlined"
                            color="inherit"
                            startIcon={<AddIcon />}
                            sx={{ maxHeight: "31.5px" }}
                            hidden={selectedId}
                            onClick={(e) => {
                                e.preventDefault();
                                setAddUserDialogOpen(true);
                            }}
                        >
                            Add User
                        </Button>
                        <Button
                            variant="outlined"
                            color="inherit"
                            startIcon={<EditOutlinedIcon />}
                            sx={{ maxHeight: "31.5px" }}
                            hidden={!selectedId}
                            onClick={(e) => {
                                e.preventDefault();
                                setEditUserDialogOpen(true);
                            }}
                        >
                            Edit User
                        </Button>
                        <Button
                            variant="outlined"
                            color="inherit"
                            startIcon={<DeleteOutlineOutlinedIcon />}
                            sx={{
                                maxHeight: "31.5px",
                            }}
                            hidden={!selectedId}
                            onClick={(e) => {
                                e.preventDefault();
                                setDeleteUserDialogOpen(true);
                            }}
                        >
                            Delete User
                        </Button>
                    </Box>
                </Box>
                {loading ? (
                    <Typography component="p" variant="body1">
                        Loading...
                    </Typography>
                ) : (
                    <UserDataTable
                        columns={columns}
                        rows={rows}
                        getRowId={(row) => {
                            setSelectedId(...row.ids);
                        }}
                    />
                )}
                <Copyright sx={{ my: 4 }} />
            </Box>
        </>
    );
}
