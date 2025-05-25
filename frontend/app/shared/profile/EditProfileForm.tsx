import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import api from '~/core/api';
import type { User } from '~/core/models';
import { handleFormError } from '../utils/errors';
import FormField from '../components/FormField';
import SubmitButton from '../components/SubmitButton';
import { useState } from 'react';

type EditProfileFormInputs = {
  first_name: string;
  last_name: string;
  email: string;
  avatar?: FileList;
};

export function EditProfileForm({ user }: { user: User }) {
  const navigate = useNavigate();
  const [previewUrl, setPreviewUrl] = useState<string>(user.avatar);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EditProfileFormInputs>({
    defaultValues: {
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setError('avatar', { message: 'File size must be less than 2MB' });
        e.target.value = '';
        return;
      }

      if (!file.type.startsWith('image/')) {
        setError('avatar', { message: 'File must be an image' });
        e.target.value = '';
        return;
      }

      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const onSubmit = async (data: EditProfileFormInputs) => {
    try {
      const formData = new FormData();
      formData.append('first_name', data.first_name);
      formData.append('last_name', data.last_name);
      formData.append('email', data.email);
      if (data.avatar?.[0]) {
        formData.append('avatar', data.avatar[0]);
      }

      await api.patch('/auth/me', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      navigate('/profile');
    } catch (error: any) {
      handleFormError<EditProfileFormInputs>(error, setError);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <FormField error={errors.avatar?.message}>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <img
              src={previewUrl}
              className="size-24 rounded-full object-cover border border-slate-200 bg-slate-100"
            />
            <div className="grow">
              <div className="mb-2">
                <input
                  type="file"
                  accept="image/*"
                  {...register('avatar')}
                  onChange={handleFileChange}
                  className="cursor-pointer hover:!bg-indigo-50 file:p-1 file:cursor-pointer file:rounded-full file:border-0 text-sm file:text-sm"
                />
              </div>
              <p className="mt-1 text-sm text-slate-500">
                JPG, PNG or GIF. Max size of 2MB.
              </p>
            </div>
          </div>
        </div>
      </FormField>

      <FormField label="Username">
        <p className="input">@{user.username}</p>
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField error={errors.first_name?.message} label="First Name">
          <input
            type="text"
            {...register('first_name', { required: 'First name is required' })}
            placeholder="Enter your first name"
          />
        </FormField>

        <FormField error={errors.last_name?.message} label="Last Name">
          <input
            type="text"
            {...register('last_name', { required: 'Last name is required' })}
            placeholder="Enter your last name"
          />
        </FormField>
      </div>

      <FormField error={errors.email?.message} label="Email">
        <input
          type="email"
          {...register('email', { required: 'Email is required' })}
          placeholder="Enter your email"
        />
      </FormField>

      <SubmitButton loading={isSubmitting}>Update Profile</SubmitButton>
    </form>
  );
}
