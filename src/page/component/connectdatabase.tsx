import axios from 'axios';

const ipaddress = import.meta.env.VITE_IPADDRESS;

// ----------------------------- หลังบ้าน -----------------------------
export const checkpermission = async (oid: string) => {
    try {
        const response = await axios.post(ipaddress + import.meta.env.VITE_CHECK_PERMISSION, { oid });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

// ออกจากระบบและเคลียร์ session ทุกอย่าง
export const logout = async () => {
    localStorage.removeItem(import.meta.env.VITE_TOKEN);
    globalThis.location.href = import.meta.env.VITE_REDIREACT_APPCENTER;
}

export const get_banner = async () => {
    try {
        const response = await axios.get(ipaddress + import.meta.env.VITE_GET_BANNER);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const save_banner = async (data: FormData) => {
    try {
        const response = await axios.post(ipaddress + import.meta.env.VITE_SAVE_BANNER, data, { headers: { 'Content-Type': 'multipart/form-data' }});
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const update_default_banner = async (banner_id: number) => {
    try {
        const response = await axios.put(ipaddress + import.meta.env.VITE_UPDATE_DEFAULT_BANNER, { banner_id });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const delete_banner = async (banner_id: number, banner_name: string) => {
    try {
        const response = await axios.delete(ipaddress + import.meta.env.VITE_DELETE_BANNER, { params: { banner_id, banner_name } });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const get_menu = async () => {
    try {
        const response = await axios.get(ipaddress + import.meta.env.VITE_GET_MENU);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const save_menu = async (data: FormData) => {
    try {
        const response = await axios.post(ipaddress + import.meta.env.VITE_SAVE_MENU, data, { headers: { 'Content-Type': 'multipart/form-data' }});
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const update_default_menu = async (menu_id: number, menu_status: string) => {
    try {
        const response = await axios.put(ipaddress + import.meta.env.VITE_UPDATE_DEFAULT_MENU, { menu_id, menu_status });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const update_edit_menu = async (menu_id: number, menu_button: string) => {
    try {
        const response = await axios.put(ipaddress + import.meta.env.VITE_UPDATE_EDIT_MENU, { menu_id, menu_button });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const delete_menu = async (menu_id: number, menu_name: string) => {
    try {
        const response = await axios.delete(ipaddress + import.meta.env.VITE_DELETE_MENU, { params: { menu_id, menu_name } });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const get_tc_menu = async () => {
    try {
        const response = await axios.get(ipaddress + import.meta.env.VITE_GET_TC_MENU);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const save_tc_menu = async (data: FormData) => {
    try {
        const response = await axios.post(ipaddress + import.meta.env.VITE_SAVE_TC_MENU, data, { headers: { 'Content-Type': 'multipart/form-data' }});
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const update_default_tc_menu = async (tc_menu_id: number, tc_menu_status: string) => {
    try {
        const response = await axios.put(ipaddress + import.meta.env.VITE_UPDATE_DEFAULT_TC_MENU, { tc_menu_id, tc_menu_status });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const update_edit_tc_menu = async (tc_menu_id: number, tc_menu_button: string, tc_menu_description1: string, tc_menu_description2: string) => {
    try {
        const response = await axios.put(ipaddress + import.meta.env.VITE_UPDATE_EDIT_TC_MENU, { tc_menu_id, tc_menu_button, tc_menu_description1, tc_menu_description2 });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const delete_tc_menu = async (tc_menu_id: number, tc_menu_name: string) => {
    try {
        const response = await axios.delete(ipaddress + import.meta.env.VITE_DELETE_TC_MENU, { params: { tc_menu_id, tc_menu_name } });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const get_corporate_menu = async () => {
    try {
        const response = await axios.get(ipaddress + import.meta.env.VITE_GET_CORPORATE_MENU);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const save_corporate_menu = async (data: FormData) => {
    try {
        const response = await axios.post(ipaddress + import.meta.env.VITE_SAVE_CORPORATE_MENU, data, { headers: { 'Content-Type': 'multipart/form-data' }});
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const update_default_corporate_menu = async (corporate_menu_id: number, corporate_menu_status: string) => {
    try {
        const response = await axios.put(ipaddress + import.meta.env.VITE_UPDATE_DEFAULT_CORPORATE_MENU, { corporate_menu_id, corporate_menu_status });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const update_edit_corporate_menu = async (corporate_menu_id: number, corporate_menu_button: string, corporate_menu_description: string) => {
    try {
        const response = await axios.put(ipaddress + import.meta.env.VITE_UPDATE_EDIT_CORPORATE_MENU, { corporate_menu_id, corporate_menu_button, corporate_menu_description });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const delete_corporate_menu = async (corporate_menu_id: number, corporate_menu_name: string) => {
    try {
        const response = await axios.delete(ipaddress + import.meta.env.VITE_DELETE_CORPORATE_MENU, { params: { corporate_menu_id, corporate_menu_name } });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

// ----------------------------- หน้าบ้าน -----------------------------
export const get_home = async () => {
    try {
        const response = await axios.get(ipaddress + import.meta.env.VITE_GET_HOME);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}