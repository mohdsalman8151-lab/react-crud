import {useEffect, useState,useRef } from 'react'
import api from '../api/axios'


import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { useNavigate } from 'react-router-dom';
import {  confirmDialog } from 'primereact/confirmdialog';


function UserList({toast}) {
    const [users, setUsers] = useState([])
    const navigate = useNavigate()
    useEffect(() => {
        getUsers()
    }, [])
    const getUsers = async () => {
        const response = await api.get('/users')
        setUsers(response.data)
    }
    const deleteUser = (id) => {
         confirmDialog({
            message: 'Do you want to delete this record?',
            header: 'Delete Confirmation',
            icon: 'pi pi-info-circle',
            acceptClassName: 'p-button-danger',
            accept : async () => {
                await api.delete(`/users/${id}`)
                 toast.current.show({ severity: 'error', summary: 'Delete', detail: 'User deleted successfully', life: 3000 });
                getUsers()
            },
            
        });
    }
    const actionButton = (rowData) => (
        <>
            <Button  icon="pi pi-pencil" className='p-button-sm p-button-warning mr-2' onClick={() => navigate(`/edit/${rowData.id}`)} />
            <Button  icon="pi pi-trash" className='p-button-sm p-button-danger' onClick={() => deleteUser(rowData.id) } />
        </>
    );
  return (
    <div >
        <div className='flex justify-content-end align-items-center mb-4' onClick={() => navigate('/add')}>
           
            <Button label="Add User" icon="pi pi-plus" />
        </div>
        <DataTable 
        value={users} 
        size="small"
        showGridlines 
        stripedRows
        paginator rows={3}
        filterDisplay="row"
        >
            <Column field="name" filter    sortable filterPlaceholder="Search by name" header="Name"></Column>
            <Column field="age" filter     sortable filterPlaceholder="Search by age" header="Age"></Column>
            <Column field="email" filter   sortable filterPlaceholder="Search by email" header="Email"></Column>
            <Column field="phone" filter   sortable filterPlaceholder="Search by phone" header="Phone"></Column>
            <Column field="address" filter sortable filterPlaceholder="Search by address" header="Address"></Column>
            <Column body={actionButton}  header="Actions" style={{width:"200px"}}> </Column>
        </DataTable>
    </div>
  )
}

export default UserList