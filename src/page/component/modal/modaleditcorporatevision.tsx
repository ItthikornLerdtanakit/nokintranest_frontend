import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import type { ModalItem as BaseModalItem } from '../interfaces';

import { checkvalueinput } from '../functions';
import { alertsmall } from '../sweetalerttwo';
import { update_edit_corporate_vision } from '../connectdatabase';

interface ModalItem extends BaseModalItem {
    CorporateVisionID: number;
    CorporateVisionDescription: string;
    get_database: () => void;
}

const Modaleditcorporatevision = (item: ModalItem) => {
    const { ShowModal, handleCloseModal, CorporateVisionID, CorporateVisionDescription, get_database } = item;
    // บันทึกแผนก
    const Submit = async () => {
        const corporate_menu_description = document.getElementById('corporate_vision_description') as HTMLInputElement;
        if (!corporate_menu_description.value) {
            checkvalueinput(corporate_menu_description, corporate_menu_description.value);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        }
        const result = await update_edit_corporate_vision(CorporateVisionID, corporate_menu_description.value);
        if (result === 'success') {
            handleCloseModal();
            alertsmall('success', 'Update Corporate Vision Successfully.');
            get_database();
        }
    }
   
    return (
        <Modal size='lg' show={ShowModal} onHide={handleCloseModal} enforceFocus={false} restoreFocus={false}>
            <Modal.Header closeButton className='bg-warning'>
                <Modal.Title>Edit Corporate Vision</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                    <Form.Group>
                        <Form.Label>Description:</Form.Label>
                        <Form.Control as='textarea' rows={10} id='corporate_vision_description' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={CorporateVisionDescription} placeholder='Enter your text here...' />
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

export default Modaleditcorporatevision;
