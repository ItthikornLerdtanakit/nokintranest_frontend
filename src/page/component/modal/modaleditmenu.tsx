import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import type { ModalItem as BaseModalItem } from '../interfaces';

import { checkvalueinput } from '../functions';
import { alertsmall } from '../sweetalerttwo';
import { update_edit_menu } from '../connectdatabase';

interface ModalItem extends BaseModalItem {
    MenuID: number;
    MenuButton: string;
    get_database: () => void;
}

const Modaleditmenu = (item: ModalItem) => {
    const { ShowModal, handleCloseModal, MenuID, MenuButton, get_database } = item;
    // บันทึกแผนก
    const Submit = async () => {
        const menu_button = document.getElementById('menu_button') as HTMLInputElement;
        if (!menu_button.value) {
            checkvalueinput(menu_button, menu_button.value);
            return;
        }
        const result = await update_edit_menu(MenuID, menu_button.value);
        if (result === 'success') {
            handleCloseModal();
            alertsmall('success', 'Update Menu Successfully.');
            get_database();
        }
    }
   
    return (
        <Modal show={ShowModal} onHide={handleCloseModal} enforceFocus={false} restoreFocus={false}>
            <Modal.Header closeButton className='bg-warning'>
                <Modal.Title>Edit Menu</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                    <Form.Group>
                        <Form.Label>Button Name:</Form.Label>
                        <Form.Control type='text' id='menu_button' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={MenuButton} placeholder='Enter your text here...' />
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer className='midpoint'>
                <Button variant='dark' onClick={handleCloseModal}>Cancel</Button>
                <Button variant='warning' onClick={Submit}>Submit</Button>
            </Modal.Footer>
        </Modal>
    )
};

export default Modaleditmenu;
