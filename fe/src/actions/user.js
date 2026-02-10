import axios from "axios";
import { config } from "../lib/config";

export default async function getUserCredentials() {
    try {
        const response = await axios.get(`${config.API_BASE_URL}/auth/me`, {
            withCredentials: true,
        });
        return response;
    } catch (error) {
        return error.response;
    }
}

export async function getUsersData() {
    try {
        const response = await axios.get(`${config.API_BASE_URL}/users`);
        return response.data;
    } catch (error) {
        return error.response;
    }
}

export async function addUser(
    username,
    email,
    password,
    role_code,
    created_by,
    dataUserRole,
) {
    try {
        const response = await axios.post(`${config.API_BASE_URL}/users`, {
            username,
            email,
            password,
            role_code,
            created_by,
            dataUserRole,
        });
        return response.data;
    } catch (error) {
        return error.response;
    }
}

export async function getDataUserEdit(id) {
    try {
        const response = await axios.get(`${config.API_BASE_URL}/users/${id}`);
        return response.data;
    } catch (error) {
        return error.response;
    }
}

export async function editUser(
    id,
    username,
    email,
    password,
    role_code,
    updated_by,
    dataUserRole,
) {
    try {
        const response = await axios.put(`${config.API_BASE_URL}/users/${id}`, {
            username,
            email,
            password,
            role_code,
            updated_by,
            dataUserRole,
        });
        return response.data;
    } catch (error) {
        return error.response;
    }
}

export async function deleteUser(id) {
    try {
        const response = await axios.delete(
            `${config.API_BASE_URL}/users/${id}`,
        );
        return response.data;
    } catch (error) {
        return error.response;
    }
}
