
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useRouter } from 'next/router';

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const onSubmit = async (data) => {
    setSubmitting(true);
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('address', data.address);
    formData.append('city', data.city);
    formData.append('state', data.state);
    formData.append('contact', data.contact);
    formData.append('email_id', data.email_id);
    if (data.image && data.image[0]) formData.append('image', data.image[0]);

    const res = await fetch('/api/addSchool', { method: 'POST', body: formData });
    if (res.ok) {
      alert('School added successfully');
      router.push('/showSchools');
    } else {
      const err = await res.json();
      alert('Error: ' + (err.error || 'Unknown'));
    }
    setSubmitting(false);
  };

  return (
    <div className="container py-4">
      <h1>Add School</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="row g-3">
        <div className="col-12">
          <label className="form-label">Name</label>
          <input className="form-control" {...register('name', { required: 'Name is required' })} />
          {errors.name && <div className="text-danger small">{errors.name.message}</div>}
        </div>

        <div className="col-12">
          <label className="form-label">Address</label>
          <input className="form-control" {...register('address', { required: 'Address required' })} />
          {errors.address && <div className="text-danger small">{errors.address.message}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label">City</label>
          <input className="form-control" {...register('city', { required: 'City required' })} />
          {errors.city && <div className="text-danger small">{errors.city.message}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label">State</label>
          <input className="form-control" {...register('state', { required: 'State required' })} />
          {errors.state && <div className="text-danger small">{errors.state.message}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label">Contact</label>
          <input type="tel" className="form-control" {...register('contact', { required: 'Contact required' })} />
          {errors.contact && <div className="text-danger small">{errors.contact.message}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label">Email</label>
          <input type="email" className="form-control"
            {...register('email_id', { required: 'Email required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })} />
          {errors.email_id && <div className="text-danger small">{errors.email_id.message}</div>}
        </div>

        <div className="col-12">
          <label className="form-label">Image</label>
          <input type="file" className="form-control" accept="image/*" {...register('image', { required: 'Please upload an image' })} />
          {errors.image && <div className="text-danger small">{errors.image.message}</div>}
        </div>

        <div className="col-12">
          <button className="btn btn-primary" type="submit" disabled={submitting}>{submitting ? 'Saving...' : 'Add School'}</button>
        </div>
      </form>
    </div>
  );
}
