function ErrorMessage({ message }) {
    
  return (
    <>
      <div className="w-full flex items-center justify-center py-5">
        <span className="text-base text-red-800 bg-red-400 px-10 rounded-sm text-center py-3 capitalize">
          {message}
        </span>
      </div>
    </>
  );
}

export default ErrorMessage;
