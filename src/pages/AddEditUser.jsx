import {useEffect} from 'react'
import {userSchema} from "../validations/userSchema"
import { Controller,useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useNavigate, useParams } from 'react-router-dom'
import { InputNumber } from 'primereact/inputnumber'
import { InputText } from 'primereact/inputtext'
import { Button } from 'primereact/button'
import { InputTextarea } from 'primereact/inputtextarea';
import api from '../api/axios'



function AddEditUser({toast}) {
  const navigate = useNavigate()
  const {register , handleSubmit, setValues, control, formState: {errors} } = useForm({
    resolver: yupResolver(userSchema)
  })
  const onSubmit = async (data) => {
    if(id){
      await api.put(`/users/${id}`, data)
      toast.current.show({ severity: 'success', summary: 'Update', detail: 'User updated successfully', life: 3000 });
       navigate('/')
       
    } else {
      await api.post('/users', data)
      toast.current.show({ severity: 'success', summary: 'Add', detail: 'User added successfully', life: 3000 });
      navigate('/')
       
    }
  }
  const {id} = useParams()
  if(id){
    useEffect(() => {
      const getUser = async () => {
        const response = await api.get(`/users/${id}`)
        setValues(response.data)
      }
      getUser()
    }, [id])
  }
  return (
    <div>
        <h2>{id ? "Edit User" : "Add User"}</h2>
        <form className='p-fluid ' style={{width: "400px"}} onSubmit={handleSubmit(onSubmit)}>
            <div className='field mb-2'>
              <label htmlFor="">Name</label>
                <InputText {...register("name")} />
                {errors.name?.message && <small className='p-error mt-2'>{errors.name?.message}</small>}
            </div>
             <div className='field mb-2'>
              <label htmlFor="">Email</label>
                <InputText {...register("email")} />
                {errors.email?.message && <small className='p-error mt-2'>{errors.email?.message}</small>}
            </div>
            {/* <div className='field mb-2'>
              <label htmlFor="">Age</label>
                <InputNumber {...register("age")} onValueChange={(e) => setValue2(e.value)} useGrouping={false}  />
                {errors.age?.message && <small className='p-error m-2'>{errors.age?.message}</small>}
            </div>
             <div className='field mb-2'>
              <label htmlFor="">Phone No.</label>
                <InputNumber {...register("phone")} onValueChange={(e) => setValue2(e.value)} useGrouping={false}  />
                {errors.phone?.message && <small className='p-error mt-2'>{errors.phone?.message}</small>}
            </div> */}
            <div className="field mb-2">
            <label>Age</label>
            <Controller
              name="age"
              control={control}
             
              render={({ field }) => (
                <InputNumber
                  value={field.value}
                  onValueChange={(e) => field.onChange(e.value)}
                  useGrouping={false}
                />
              )}
            />
            {errors.age && (
              <small className="p-error">{errors.age.message}</small>
            )}
          </div>

          <div className="field mb-2">
            <label>Phone No.</label>
            <Controller
              name="phone"
              control={control}
             
              render={({ field }) => (
                <InputNumber
                  value={field.value}
                  onValueChange={(e) => field.onChange(e.value)}
                  useGrouping={false}
                />
              )}
            />
            {errors.phone && (
              <small className="p-error">{errors.phone.message}</small>
            )}
          </div>
             <div className='field mb-2'>
              <label htmlFor="">Address</label>
                <InputTextarea {...register("address")} />
                {errors.address?.message && <small className='p-error mt-2'>{errors.address?.message}</small>}
            </div>
             <div className='field mb-2'>
                <Button label={id ? "Update" : "Save"} />
             </div>
        </form>
    </div>
  )
}

export default AddEditUser