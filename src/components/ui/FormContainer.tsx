export const FormContainer = ({ children }: any) => {
  return (
    <div className="max-w-lg mx-auto p-6 shadow-xl rounded-xl bg-white">
      <h2 className="text-2xl font-semibold mb-4 text-center">Signup Form</h2>
      {children}
    </div>
  );
};
