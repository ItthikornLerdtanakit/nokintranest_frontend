import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import type { ModalItem as BaseModalItem } from '../interfaces';

import { checkvalueinput } from '../functions';
import { alertsmall } from '../sweetalerttwo';
import { update_edit_corporate_menu } from '../connectdatabase';

interface ModalItem extends BaseModalItem {
    CorporateMenuID: number;
    CorporateMenuButton: string;
    CorporateMenuDescription: string;
    get_database: () => void;
}

const Modaleditcorporatemenu = (item: ModalItem) => {
    const { ShowModal, handleCloseModal, CorporateMenuID, CorporateMenuButton, CorporateMenuDescription, get_database } = item;
    // บันทึกแผนก
    const Submit = async () => {
        const corporate_menu_button = document.getElementById('corporate_menu_button') as HTMLInputElement;
        const corporate_menu_description = document.getElementById('corporate_menu_description') as HTMLInputElement;
        if (!corporate_menu_button.value || !corporate_menu_description.value) {
            checkvalueinput(corporate_menu_button, corporate_menu_button.value);
            checkvalueinput(corporate_menu_description, corporate_menu_description.value);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        }
        const result = await update_edit_corporate_menu(CorporateMenuID, corporate_menu_button.value, corporate_menu_description.value);
        if (result === 'success') {
            handleCloseModal();
            alertsmall('success', 'Update Corporate Menu Successfully.');
            get_database();
        }
    }
   
    return (
        <Modal show={ShowModal} onHide={handleCloseModal} enforceFocus={false} restoreFocus={false}>
            <Modal.Header closeButton className='bg-warning'>
                <Modal.Title>Edit Corporate Menu</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                    <Form.Group>
                        <Form.Label>Button Name:</Form.Label>
                        <Form.Control type='text' id='corporate_menu_button' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={CorporateMenuButton} placeholder='Enter your text here...' />
                    </Form.Group>
                </Form>
                <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                    <Form.Group>
                        <Form.Label>Description:</Form.Label>
                        <Form.Control as='textarea' rows={3} id='corporate_menu_description' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={CorporateMenuDescription} placeholder='Enter your text here...' />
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

export default Modaleditcorporatemenu;
