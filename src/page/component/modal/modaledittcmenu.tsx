import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import type { ModalItem as BaseModalItem } from '../interfaces';

import { checkvalueinput } from '../functions';
import { alertsmall } from '../sweetalerttwo';
import { update_edit_tc_menu } from '../connectdatabase';

interface ModalItem extends BaseModalItem {
    TCMenuID: number;
    TCMenuTitle: string;
    TCMenuDescription1: string;
    TCMenuDescription2: string;
    get_database: () => void;
}

const Modaledittcmenu = (item: ModalItem) => {
    const { ShowModal, handleCloseModal, TCMenuID, TCMenuTitle, TCMenuDescription1, TCMenuDescription2, get_database } = item;
    // บันทึกแผนก
    const Submit = async () => {
        const tc_menu_title = document.getElementById('tc_menu_title') as HTMLInputElement;
        const tc_menu_description1 = document.getElementById('tc_menu_description1') as HTMLInputElement;
        const tc_menu_description2 = document.getElementById('tc_menu_description2') as HTMLInputElement;
        if (!tc_menu_title.value || !tc_menu_description1.value || !tc_menu_description2.value) {
            checkvalueinput(tc_menu_title, tc_menu_title.value);
            checkvalueinput(tc_menu_description1, tc_menu_description1.value);
            checkvalueinput(tc_menu_description2, tc_menu_description2.value);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        }
        const result = await update_edit_tc_menu(TCMenuID, tc_menu_title.value, tc_menu_description1.value, tc_menu_description1.value);
        if (result === 'success') {
            handleCloseModal();
            alertsmall('success', 'Update Corporate Menu Successfully.');
            get_database();
        }
    }
   
    return (
        <Modal show={ShowModal} onHide={handleCloseModal} enforceFocus={false} restoreFocus={false}>
            <Modal.Header closeButton className='bg-warning'>
                <Modal.Title>Edit Training Courses Menu</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                    <Form.Group>
                        <Form.Label>Title:</Form.Label>
                        <Form.Control type='text' id='tc_menu_title' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={TCMenuTitle} placeholder='Enter your text here...' />
                    </Form.Group>
                </Form>
                <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                    <Form.Group>
                        <Form.Label>Description1:</Form.Label>
                        <Form.Control as='textarea' rows={3} id='tc_menu_description1' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={TCMenuDescription1} placeholder='Enter your text here...' />
                    </Form.Group>
                </Form>
                <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                    <Form.Group>
                        <Form.Label>Description2:</Form.Label>
                        <Form.Control as='textarea' rows={3} id='tc_menu_description2' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={TCMenuDescription2} placeholder='Enter your text here...' />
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

export default Modaledittcmenu;
