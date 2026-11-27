import { User } from "@/types/models";
import { api } from "../api";

export async function getUser() {
    const res = await api.get('/user');

    return res.data ?? false;
}