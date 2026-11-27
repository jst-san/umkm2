import { create } from "axios";

export const api = create({
    baseURL: 'http://192.168.180.206:8000/api'
})