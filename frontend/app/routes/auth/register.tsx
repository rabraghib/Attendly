import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router';
import FormField from '~/shared/components/FormField';
import SubmitButton from '~/shared/components/SubmitButton';
import api from '~/core/api';
import { handleFormError } from '~/shared/utils/errors';
import toast from 'react-hot-toast';

type RegisterFormValues = {
  username: string;
  email: string;
  password: string;
  first_name: string;
  last_name: string;
};

export default function Register() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<RegisterFormValues>();

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      await api.post('/auth/register', data);
      toast.success('Registration successful! Please log in.');
      navigate('/login');
    } catch (err) {
      handleFormError<RegisterFormValues>(err, setError);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h2 className="text-2xl font-bold text-center mb-8">Create an Account</h2>

      <FormField label="First Name" error={errors.first_name?.message}>
        <input
          type="text"
          {...register('first_name', { required: 'First name is required' })}
        />
      </FormField>

      <FormField label="Last Name" error={errors.last_name?.message}>
        <input
          type="text"
          {...register('last_name', { required: 'Last name is required' })}
        />
      </FormField>

      <FormField label="Username" error={errors.username?.message}>
        <input
          type="text"
          {...register('username', { required: 'Username is required' })}
        />
      </FormField>

      <FormField label="Email" error={errors.email?.message}>
        <input
          type="email"
          {...register('email', { required: 'Email is required' })}
        />
      </FormField>

      <FormField label="Password" error={errors.password?.message}>
        <input
          type="password"
          {...register('password', { required: 'Password is required' })}
        />
      </FormField>

      <br />

      <SubmitButton loading={isSubmitting}>Register</SubmitButton>

      <p className="text-sm text-slate-600 text-center">
        Already have an account?{' '}
        <Link to="/login" className="text-indigo-600 hover:underline">
          Log in
        </Link>
      </p>
    </form>
  );
}
