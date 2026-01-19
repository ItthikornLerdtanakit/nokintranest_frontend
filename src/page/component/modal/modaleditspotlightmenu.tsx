import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import type { ModalItem as BaseModalItem } from '../interfaces';

import { checkvalueinput } from '../functions';
import { alertsmall } from '../sweetalerttwo';
import { update_edit_spotlight_menu } from '../connectdatabase';

interface ModalItem extends BaseModalItem {
    SpotLightMenuID: number;
    SpotLightMenuButton: string;
    SpotLightMenuRedirect: string;
    get_database: () => void;
}

const Modaleditspotlightmenu = (item: ModalItem) => {
    const { ShowModal, handleCloseModal, SpotLightMenuID, SpotLightMenuButton, SpotLightMenuRedirect, get_database } = item;
    // บันทึกแผนก
    const Submit = async () => {
        const spotlight_menu_button = document.getElementById('spotlight_menu_button') as HTMLInputElement;
        const spotlight_menu_redirect = document.getElementById('spotlight_menu_redirect') as HTMLInputElement;
        if (!spotlight_menu_button.value || !spotlight_menu_redirect.value) {
            checkvalueinput(spotlight_menu_button, spotlight_menu_button.value);
            checkvalueinput(spotlight_menu_redirect, spotlight_menu_redirect.value);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        }
        const result = await update_edit_spotlight_menu(SpotLightMenuID, spotlight_menu_button.value, spotlight_menu_redirect.value);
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
                        <Form.Control type='text' id='spotlight_menu_button' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={SpotLightMenuButton} placeholder='Enter your text here...' />
                    </Form.Group>
                </Form>
                <Form className='mb-4'>
                    <Form.Group>
                        <Form.Label>Redirect:</Form.Label>
                        <Form.Control type='text' id='spotlight_menu_redirect' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={SpotLightMenuRedirect} placeholder='Enter your text here...' />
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

export default Modaleditspotlightmenu;
