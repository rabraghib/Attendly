type SubmitButtonProps = {
  children: string;
  loading?: boolean;
};

export default function SubmitButton({ children, loading }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={`w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 ${
        !loading && 'cursor-pointer'
      }`}
    >
      {loading ? 'Loading...' : children}
    </button>
  );
}
