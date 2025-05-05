import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router';
import api from '~/core/api';
import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from '~/core/constants';
import FormField from '~/shared/components/FormField';
import SubmitButton from '~/shared/components/SubmitButton';
import { handleFormError } from '~/shared/utils/errors';

type LoginFormInputs = {
  username: string;
  password: string;
};

export default function Login() {
  const navigate = useNavigate();
  const {
    setError,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormInputs>();

  const onSubmit = async (data: LoginFormInputs) => {
    try {
      const response = await api.post('/auth/login', data);
      const { access, refresh } = response.data;
      localStorage.setItem(ACCESS_TOKEN_KEY, access);
      localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
      toast.success('Login successful!');
      navigate('/');
    } catch (error: any) {
      handleFormError<LoginFormInputs>(error, setError);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-bold text-center mb-8">Welcome Back!</h2>

      <FormField label="Username" error={errors.username?.message}>
        <input
          autoComplete="username"
          {...register('username', { required: 'Username is required' })}
        />
      </FormField>

      <FormField label="Password" error={errors.password?.message}>
        <input
          type="password"
          autoComplete="current-password"
          {...register('password', { required: 'Password is required' })}
        />
      </FormField>

      <br />
      <SubmitButton loading={isSubmitting}>Login</SubmitButton>

      <p className="text-sm text-center">
        Don't have an account?{' '}
        <Link to="/register" className="text-indigo-600 hover:underline">
          Register
        </Link>
      </p>
    </form>
  );
}
