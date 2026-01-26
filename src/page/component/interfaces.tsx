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
    menu_redirect: string;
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

export interface CorporateVisionItem {
    corporate_vision_id?: number;
    corporate_vision_name: string;
    corporate_vision_description: string;
    corporate_vision_size: number;
    corporate_vision_type: string;
    corporate_vision_status: string;
    corporate_vision_created_at: string;
}

export interface SpotLightMenuItem {
    spotlight_menu_id?: number;
    spotlight_menu_name: string;
    spotlight_menu_button: string;
    spotlight_menu_redirect: string;
    spotlight_menu_size: number;
    spotlight_menu_type: string;
    spotlight_menu_status: string;
    spotlight_menu_created_at: string;
}

export interface SpotLightItem {
    spotlight_id: number;
    spotlight_code: string;
    spotlight_name: string;
    spotlight_position: string;
    spotlight_department: string;
    spotlight_type: string;
    spotlight_image: string;
    spotlight_story: string;
    spotlight_created_at: string;
}

export interface NewsItem {
    news_id?: number;
    news_title: string;
    news_content: string;
    news_count_image: number;
    news_create: string;
    news_create_update: string;
    news_created_at: string;
}

export interface DocumentItem {
    document_id?: number;
    document_filename: string;
    document_number: string;
    document_name: string;
    document_size: number;
    document_create: string;
    document_create_update: string;
    document_created_at: string;
    document_created_at_show: string;
}

export interface AnnouncementItem {
    announcement_id?: number;
    announcement_name: string;
    announcement_title: string;
    announcement_size: number;
    announcement_created_at: string;
}

export interface DepartmentItem {
    department_id: number;
    department_code: number;
    department_name: string;
    department_supervisor: number;
}

export interface EmployeeItem {
    employee_id: number;
    employee_code: string;
    employee_nameen: string;
    employee_nameth: string;
    employee_position: string;
    employee_supervisor: string;
    employee_usertype: string;
    employee_email: string;
    employee_level: string;
    employee_status: string;
    employee_image: string;
    employee_annotation: string;
    employee_startdate: string;
    employee_enddate: string;
}

export interface CalendarItem {
    title: string;
    start: string;
    allDay: boolean;
    end: string;
    backgroundColor: string;
}

export interface SnapLearnItem {
    snaplearn_id: string;
    snaplearn_title: string;
    snaplearn_type: string;
    snaplearn_allday: number;
    snaplearn_datestart: string;
    snaplearn_dateend: string;
    snaplearn_datestart_show: string;
    snaplearn_dateend_show: string;
    snaplearn_date: string;
    snaplearn_datefull: string;
    snaplearn_timestart_edit: string;
    snaplearn_timeend_edit: string;
    snaplearn_venue: string;
    snaplearn_detail: string;
    snaplearn_image: string;
    snaplearn_color: string;
    snaplearn_created_at: string;
}

export interface EmployeeWithDepartment extends EmployeeItem, DepartmentItem { }