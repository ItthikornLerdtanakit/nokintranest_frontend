import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import type { ModalItem as BaseModalItem } from '../interfaces';

import { checkvalueinput } from '../functions';
import { alertsmall } from '../sweetalerttwo';
import { update_edit_document } from '../connectdatabase';

interface ModalItem extends BaseModalItem {
    DocumentID: number;
    DocumentNumber: string;
    DocumentName: string;
    get_database: () => void;
}

const Modaleditdocument = (item: ModalItem) => {
    const { ShowModal, handleCloseModal, DocumentID, DocumentNumber, DocumentName, get_database } = item;
    // บันทึกแผนก
    const Submit = async () => {
        const document_number = document.getElementById('document_number') as HTMLInputElement;
        const document_name = document.getElementById('document_name') as HTMLInputElement;
        if (!document_number.value || !document_name.value) {
            checkvalueinput(document_number, document_number.value);
            checkvalueinput(document_name, document_name.value);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        }
        const result = await update_edit_document(DocumentID, document_number.value, document_name.value, 'Itthikorn Lerdtanakit');
        if (result === 'success') {
            handleCloseModal();
            alertsmall('success', 'Update Document Detail Successfully.');
            get_database();
        }
    }
   
    return (
        <Modal show={ShowModal} onHide={handleCloseModal} enforceFocus={false} restoreFocus={false}>
            <Modal.Header closeButton className='bg-warning'>
                <Modal.Title>Edit Document Detail</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                    <Form.Group>
                        <Form.Label>Document Number:</Form.Label>
                        <Form.Control type='text' id='document_number' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={DocumentNumber} placeholder='Enter your text here...' />
                    </Form.Group>
                </Form>
                <Form className='mb-4'>
                    <Form.Group>
                        <Form.Label>Document Name:</Form.Label>
                        <Form.Control type='text' id='document_name' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={DocumentName} placeholder='Enter your text here...' />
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

export default Modaleditdocument;
