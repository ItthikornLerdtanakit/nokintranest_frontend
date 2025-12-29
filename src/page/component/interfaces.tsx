export interface FileInfoTypeItem {
    name: string;
    size: number;
    type: string;
    lastModified: string;
}

export interface ModalItem {
    ShowModal: boolean;
    handleCloseModal: () => void;
}

export interface BannerItem {
    banner_id?: number;
    banner_name: string;
    banner_size: number;
    banner_type: string;
    banner_status: string;
    banner_created_at: string;
}

export interface PaginationItem {
    CountEmployee: number;
    ItemsPerPage: number;
    CurrentNumberPage: number;
    setCurrentNumberPage: React.Dispatch<React.SetStateAction<number>>;
}

export interface MenuItem {
    menu_id?: number;
    menu_name: string;
    menu_button: string;
    menu_size: number;
    menu_type: string;
    menu_status: string;
    menu_created_at: string;
}

export interface TCMenuItem {
    tc_menu_id?: number;
    tc_menu_name: string;
    tc_menu_title: string;
    tc_menu_description1: string;
    tc_menu_description2: string;
    tc_menu_size: number;
    tc_menu_type: string;
    tc_menu_status: string;
    tc_menu_created_at: string;
}

export interface CorporateMenuItem {
    corporate_menu_id?: number;
    corporate_menu_name: string;
    corporate_menu_button: string;
    corporate_menu_description: string;
    corporate_menu_size: number;
    corporate_menu_type: string;
    corporate_menu_status: string;
    corporate_menu_created_at: string;
}