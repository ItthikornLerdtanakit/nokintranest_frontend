import { useEffect, useState, useRef } from 'react';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import Form from 'react-bootstrap/Form';

import type { FileInfoTypeItem, DocumentItem } from '../component/interfaces';

import Sidebar from '../component/sidebar';
import { get_document, save_document, delete_document } from '../component/connectdatabase';
import Pagination from '../component/pagination';
import { FormatSize, checkvalueinput } from '../component/functions';
import { alertsmall, alerterror, alertquestion } from '../component/sweetalerttwo';
import Modaleditdocument from '../component/modal/modaleditdocument';

import { Upload, Check, X, FileImage, HardDrive, FileType, Trash2, Pencil } from 'lucide-react';

const AddDocument = () => {
    useEffect(() => {
        document.title = 'Add Document';
        get_database();
    }, [])

    const [Document, setDocument] = useState<DocumentItem[]>([]);
    const get_database = async () => {
        const result = await get_document();
        setDocument(result);
    }

    const ChooseRef = useRef<HTMLInputElement | null>(null);
    const [FileInfo, setFileInfo] = useState<FileInfoTypeItem | null>(null);
    const [FileDocument, setFileDocument] = useState<File | null>(null);

    const [CurrentNumberPage, setCurrentNumberPage] = useState(1);
    const StartIndex = (CurrentNumberPage - 1) * 4;
    const EndIndex = StartIndex + 4;
    const FilterDocument = Document.slice(StartIndex, EndIndex);

    const SelectDocument = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileDocument(file);
            setFileInfo({
                name: file.name,
                size: file.size,
                type: file.type || 'Unknown',
                lastModified: new Date(file.lastModified).toLocaleString(),
            });
        } else {
            setFileDocument(null);
            setFileInfo(null);
            if (ChooseRef.current) ChooseRef.current.value = '';
        }
    };
    const handleChoose = () => ChooseRef.current?.click();

    const savedocument = async () => {
        const document_number = document.getElementById('document_number') as HTMLInputElement;
        const document_name = document.getElementById('document_name') as HTMLInputElement;
        if (!document_number.value || !document_name.value) {
            checkvalueinput(document_number, document_number.value);
            checkvalueinput(document_name, document_name.value);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        }
        const formData = new FormData();
        formData.append('document_number', document_number.value);
        formData.append('document_name', document_name.value);
        formData.append('document_create', 'Itthikorn Lerdtanakit');
        formData.append('file_document', FileDocument!);
        const result = await save_document(formData);
        if (result === 'success') {
            alertsmall('success', 'Add File Successfully.');
            get_database();
            setFileDocument(null);
            setFileInfo(null);
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const deletedocument = async (document_id: number, document_filename: string) => {
        const response = await alertquestion(`Do you want to delete ${document_filename} ?`);
        if (response.isConfirmed) {
            const result = await delete_document(document_id, document_filename);
            if (result === 'success') {
                alertsmall('success', 'Delete File Successfully.');
                get_database();
            } else {
                alerterror('You cannot log in. Please contact the system administrator for assistance.');
            }
        }
    }

    const [ShowModal, setShowModal] = useState(false);
    const [DocumentID, setDocumentID] = useState(0);
    const [DocumentNumber, setDocumentNumber] = useState('');
    const [DocumentName, setDocumentName] = useState('');
    const OpenModalEdit = (document_id: number, document_number: string, document_name: string) => {
        setDocumentID(document_id);
        setDocumentNumber(document_number);
        setDocumentName(document_name);
        setShowModal(true);
    }
    const handleCloseModal = () => setShowModal(false);

    return (
        <div className='d-flex'>
            <Sidebar page={9} />
            <Container fluid className='py-4 content flex-grow-1'>
                <div className='title-section' style={{ fontSize: 26 }}>Add File Document Page</div>
                <Row className='mt-4'>
                    <Col md={12}>
                        <Row>
                            <div className='mt-2 '>
                                <Col md={12} className='mt-3'>
                                    {FileInfo ? (
                                        <div style={{ border: '2px dashed #d3d9e3', borderRadius: 12, padding: '20px 25px' }}>
                                            <Row className='align-items-center'>
                                                <Col md={4}>
                                                    <Row>
                                                        <h4><strong>Detail File</strong></h4>
                                                        <Col md={12} className='mt-2 d-flex align-items-center gap-2'>
                                                            <FileImage size={28} />
                                                            <div>
                                                                <strong>File Name</strong>
                                                                <div style={{ maxWidth: 300, wordBreak: 'break-word', overflowWrap: 'anywhere' }}>{FileInfo?.name}</div>
                                                            </div>
                                                        </Col>
                                                        <Col md={12} className='mt-2 d-flex align-items-center gap-2'>
                                                            <HardDrive />
                                                            <div>
                                                                <strong>File Size</strong>
                                                                <div>{FormatSize(FileInfo.size)}</div>
                                                            </div>
                                                        </Col>
                                                        <Col md={12} className='mt-2 d-flex align-items-center gap-2'>
                                                            <FileType />
                                                            <div>
                                                                <strong>File Image Type</strong>
                                                                <div>{FileInfo?.type}</div>
                                                            </div>
                                                        </Col>
                                                    </Row>
                                                </Col>
                                                <Col md={4}>
                                                    <Form className='mb-4'>
                                                        <Form.Group>
                                                            <Form.Label>Document Number:</Form.Label>
                                                            <Form.Control type='text' id='document_number' onChange={(e) => checkvalueinput(e.target, e.target.value)} placeholder='Enter your text here...' />
                                                        </Form.Group>
                                                    </Form>
                                                    <Form className='mb-4'>
                                                        <Form.Group>
                                                            <Form.Label>Name:</Form.Label>
                                                            <Form.Control type='text' id='document_name' onChange={(e) => checkvalueinput(e.target, e.target.value)} placeholder='Enter your text here...' />
                                                        </Form.Group>
                                                    </Form>
                                                </Col>
                                            </Row>
                                            <div className='mt-2 midpoint'>
                                                <Button variant='dark' className='me-2 midpoint' onClick={() => setFileInfo(null)}><X className='me-1' />Cancel</Button>
                                                <Button variant='warning' className='me-2 midpoint' onClick={savedocument}><Check className='me-1' />Save</Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <button className='buttonnone w-100 border-2 border-dashes rounded-lg p-6 mb-6' onClick={handleChoose}>
                                            <div className='position-relative d-flex flex-column justify-content-center align-items-center text-center' style={{ border: '2px dashed #d3d9e3', borderRadius: 12, height: 260, color: '#6b7280', padding: '20px 25px' }}>
                                                <h4 style={{ position: 'absolute', top: 15, left: 20, fontWeight: 600, color: '#374151', margin: 0 }}>Upload File</h4>
                                                <Upload style={{ fontSize: 50 }} />
                                                <input type='file' className='d-none' accept='.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt' ref={ChooseRef} onChange={SelectDocument} />
                                                <p className='mt-2 mb-1' style={{ color: '#6b7280' }}>Click to upload an File</p>
                                                <small style={{ color: '#9aa1b2' }}>Supported document formats: PDF, Word, Excel, and PowerPoint files.</small>
                                            </div>
                                        </button>
                                    )}
                                </Col>
                                <Col md={12} className='mt-2'>
                                    <Table className='text-center' style={{ width: '100%', backgroundColor: '#fff7d1', border: '3px solid #ffca2c', verticalAlign: 'middle' }}>
                                        <thead>
                                            <tr style={{ background: '#ffc107', verticalAlign: 'middle' }}>
                                                <th>Document No</th>
                                                <th>Document Filename</th>
                                                <th>Document Number</th>
                                                <th>Document Name</th>
                                                <th>Document Size</th>
                                                <th>Document Create</th>
                                                <th>Document Date</th>
                                                <th>Manage</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {FilterDocument.map((row, i) => (
                                                <tr key={row.document_id} style={{ background: i % 2 === 0 ? '#fff3cd' : '#ffecb5' }}>
                                                    <td>{i + 1}</td>
                                                    <td>{row.document_filename}</td>
                                                    <td>{row.document_number}</td>
                                                    <td>{row.document_name}</td>
                                                    <td>{FormatSize(row.document_size)}</td>
                                                    <td>{row.document_create_update}</td>
                                                    <td>{row.document_created_at}</td>
                                                    <td style={{ width: 170 }}>
                                                        <Button variant='info' className='me-2' onClick={() => OpenModalEdit(Number(row.document_id), row.document_number, row.document_name)}><Pencil size={18} /></Button>
                                                        <Button variant='dark' onClick={() => deletedocument(Number(row.document_id), row.document_filename)}><Trash2 size={18} /></Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </Table>
                                    <Pagination CountEmployee={Document.length} ItemsPerPage={4} CurrentNumberPage={CurrentNumberPage} setCurrentNumberPage={setCurrentNumberPage} />
                                </Col>
                            </div>
                        </Row>
                    </Col>
                </Row>
            </Container>
            <Modaleditdocument ShowModal={ShowModal} handleCloseModal={handleCloseModal} DocumentID={DocumentID} DocumentNumber={DocumentNumber} DocumentName={DocumentName} get_database={get_database} />
        </div>
    )
}

export default AddDocument;