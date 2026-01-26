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

export const delete_banner = async (banner_id: number, banner_name: string, banner_type: string) => {
    try {
        const response = await axios.delete(ipaddress + import.meta.env.VITE_DELETE_BANNER, { params: { banner_id, banner_name, banner_type } });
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

export const update_edit_menu = async (menu_id: number, menu_button: string, menu_redirect: string) => {
    try {
        const response = await axios.put(ipaddress + import.meta.env.VITE_UPDATE_EDIT_MENU, { menu_id, menu_button, menu_redirect });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const delete_menu = async (menu_id: number, menu_name: string, menu_type: string) => {
    try {
        const response = await axios.delete(ipaddress + import.meta.env.VITE_DELETE_MENU, { params: { menu_id, menu_name, menu_type } });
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

export const delete_tc_menu = async (tc_menu_id: number, tc_menu_name: string, tc_menu_type: string) => {
    try {
        const response = await axios.delete(ipaddress + import.meta.env.VITE_DELETE_TC_MENU, { params: { tc_menu_id, tc_menu_name, tc_menu_type } });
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

export const delete_corporate_menu = async (corporate_menu_id: number, corporate_menu_name: string, corporate_menu_type: string) => {
    try {
        const response = await axios.delete(ipaddress + import.meta.env.VITE_DELETE_CORPORATE_MENU, { params: { corporate_menu_id, corporate_menu_name, corporate_menu_type } });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const get_corporate_vision = async () => {
    try {
        const response = await axios.get(ipaddress + import.meta.env.VITE_GET_CORPORATE_VISION);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const save_corporate_vision = async (data: FormData) => {
    try {
        const response = await axios.post(ipaddress + import.meta.env.VITE_SAVE_CORPORATE_VISION, data, { headers: { 'Content-Type': 'multipart/form-data' }});
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const update_default_corporate_vision = async (corporate_vision_id: number, corporate_vision_status: string) => {
    try {
        const response = await axios.put(ipaddress + import.meta.env.VITE_UPDATE_DEFAULT_CORPORATE_VISION, { corporate_vision_id, corporate_vision_status });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const update_edit_corporate_vision = async (corporate_vision_id: number, corporate_vision_description: string) => {
    try {
        const response = await axios.put(ipaddress + import.meta.env.VITE_UPDATE_EDIT_CORPORATE_VISION, { corporate_vision_id, corporate_vision_description });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const delete_corporate_vision = async (corporate_vision_id: number, corporate_vision_name: string, corporate_vision_type: string) => {
    try {
        const response = await axios.delete(ipaddress + import.meta.env.VITE_DELETE_CORPORATE_VISION, { params: { corporate_vision_id, corporate_vision_name, corporate_vision_type } });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const get_spotlight_menu = async () => {
    try {
        const response = await axios.get(ipaddress + import.meta.env.VITE_GET_SPOTLIGHT_MENU);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const save_spotlight_menu = async (data: FormData) => {
    try {
        const response = await axios.post(ipaddress + import.meta.env.VITE_SAVE_SPOTLIGHT_MENU, data, { headers: { 'Content-Type': 'multipart/form-data' }});
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const update_default_spotlight_menu = async (spotlight_menu_id: number, spotlight_menu_status: string) => {
    try {
        const response = await axios.put(ipaddress + import.meta.env.VITE_UPDATE_DEFAULT_SPOTLIGHT_MENU, { spotlight_menu_id, spotlight_menu_status });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const update_edit_spotlight_menu = async (spotlight_menu_id: number, spotlight_menu_button: string, spotlight_menu_redirect: string) => {
    try {
        const response = await axios.put(ipaddress + import.meta.env.VITE_UPDATE_EDIT_SPOTLIGHT_MENU, { spotlight_menu_id, spotlight_menu_button, spotlight_menu_redirect });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const delete_spotlight_menu = async (spotlight_menu_id: number, spotlight_menu_name: string, spotlight_menu_type: string) => {
    try {
        const response = await axios.delete(ipaddress + import.meta.env.VITE_DELETE_SPOTLIGHT_MENU, { params: { spotlight_menu_id, spotlight_menu_name, spotlight_menu_type } });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const get_spotlight = async () => {
    try {
        const response = await axios.get(ipaddress + import.meta.env.VITE_GET_SPOTLIGHT);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const save_spotlight = async (data: FormData) => {
    try {
        const response = await axios.post(ipaddress + import.meta.env.VITE_SAVE_SPOTLIGHT, data, { headers: { 'Content-Type': 'multipart/form-data' }});
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const delete_spotlight = async (spotlight_id: number, spotlight_image: string) => {
    try {
        const response = await axios.delete(ipaddress + import.meta.env.VITE_DELETE_SPOTLIGHT, { params: { spotlight_id, spotlight_image } });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const get_news = async () => {
    try {
        const response = await axios.get(ipaddress + import.meta.env.VITE_GET_NEWS);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const get_images_news = async (news_id: number) => {
    try {
        const response = await axios.get(ipaddress + import.meta.env.VITE_GET_IMAGES_NEWS, { params: { news_id } });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const save_news = async (data: FormData) => {
    try {
        const response = await axios.post(ipaddress + import.meta.env.VITE_SAVE_NEWS, data, { headers: { 'Content-Type': 'multipart/form-data' }});
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const update_news = async (data: FormData) => {
    try {
        const response = await axios.put(ipaddress + import.meta.env.VITE_UPDATE_NEWS, data, { headers: { 'Content-Type': 'multipart/form-data' }});
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const delete_news = async (news_id: number) => {
    try {
        const response = await axios.delete(ipaddress + import.meta.env.VITE_DELETE_NEWS, { params: { news_id } });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const get_document = async () => {
    try {
        const response = await axios.get(ipaddress + import.meta.env.VITE_GET_DOCUMENT);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const save_document = async (data: FormData) => {
    try {
        const response = await axios.post(ipaddress + import.meta.env.VITE_SAVE_DOCUMENT, data, { headers: { 'Content-Type': 'multipart/form-data' }});
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const update_edit_document = async (document_id: number, document_number: string, document_name: string, document_create: string) => {
    try {
        console.log(ipaddress + import.meta.env.VITE_UPDATE_EDIT_DOCUMENT);
        const response = await axios.put(ipaddress + import.meta.env.VITE_UPDATE_EDIT_DOCUMENT, { document_id, document_number, document_name, document_create });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const delete_document = async (document_id: number, document_filename: string) => {
    try {
        const response = await axios.delete(ipaddress + import.meta.env.VITE_DELETE_DOCUMENT, { params: { document_id, document_filename } });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const get_announcement = async () => {
    try {
        const response = await axios.get(ipaddress + import.meta.env.VITE_GET_ANNOUNCEMENT);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const save_announcement = async (data: FormData) => {
    try {
        const response = await axios.post(ipaddress + import.meta.env.VITE_SAVE_ANNOUNCEMENT, data, { headers: { 'Content-Type': 'multipart/form-data' }});
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const update_edit_announcement = async (announcement_id: number, announcement_title: string) => {
    try {
        const response = await axios.put(ipaddress + import.meta.env.VITE_UPDATE_EDIT_ANNOUNCEMENT, { announcement_id, announcement_title });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const delete_announcement = async (announcement_id: number, announcement_name: string) => {
    try {
        const response = await axios.delete(ipaddress + import.meta.env.VITE_DELETE_ANNOUNCEMENT, { params: { announcement_id, announcement_name } });
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const get_snaplearn = async () => {
    try {
        const response = await axios.get(ipaddress + import.meta.env.VITE_GET_SNAPLEARN);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const save_snaplearn = async (data: FormData) => {
    try {
        const response = await axios.post(ipaddress + import.meta.env.VITE_SAVE_SNAPLEARN, data, { headers: { 'Content-Type': 'multipart/form-data' }});
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const update_snaplearn = async (data: FormData) => {
    try {
        const response = await axios.put(ipaddress + import.meta.env.VITE_UPDATE_SNAPLEARN, data, { headers: { 'Content-Type': 'multipart/form-data' }});
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const delete_sanplearn = async (snaplearn_id: number, snaplearn_image: string) => {
    try {
        const response = await axios.delete(ipaddress + import.meta.env.VITE_DELETE_SNAPLEARN, { params: { snaplearn_id, snaplearn_image } });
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

// ดึงข้อมูลทุกแผนก
export const get_department = async () => {
    try {
        const response = await axios.get(ipaddress + import.meta.env.VITE_GET_DEPARTMENT);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

// ดึงข้อมูลรายชื่อพนักงาน
export const get_employee = async () => {
    try {
        const response = await axios.get(ipaddress + import.meta.env.VITE_GET_EMPLOYEE);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}