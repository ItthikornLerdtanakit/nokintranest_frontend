export const FormatSize = (size: number) => {
    if (size < 1024) return `${size} bytes`;
    else if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
    else return `${(size / (1024 * 1024)).toFixed(2)} MB`;
};

// ทำกรอบแดงเพื่อเตือนว่ายังไม่มีข้อมูลที่ต้องการสำหรับ input
export const checkvalueinput = (element: HTMLElement, value: string | number) => {
    if (value) {
        element.style.border = '1px solid rgb(222, 226, 230)';
    } else {
        element.style.border = '2px solid red';
    }
}