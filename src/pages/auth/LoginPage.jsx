import { Link, useNavigate } from "react-router-dom";
import LoginForm from "../../Components/auth/LoginForm";
import { useState } from "react";

const LoginPage = () => {
  const [loginType, setLoginType] = useState("student"); 
  const navigate = useNavigate();

  const handleLoginTypeChange = (type) => {
    setLoginType(type);
  };

  return (
    <div className='min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8'>
      <div className='sm:mx-auto sm:w-full sm:max-w-md'>
        {/* <img className='mx-auto h-40 w-auto' src='/logo.svg' alt='LinkedIn' /> */}
        <h2 className='text-center text-3xl font-Poppins text-gray-900'>
          Login to your account
        </h2>
      </div>

      <div className='mt-8 sm:mx-auto sm:w-full sm:max-w-md shadow-md'>
        <div className='bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10'>
          <LoginForm loginType={loginType} />
          <div className='mt-6'>
            <div className='relative'>
              <div className='absolute inset-0 flex items-center'>
                <div className='w-full border-t border-gray-300'></div>
              </div>
              <div className='relative flex justify-center text-sm'>
                <span className='px-2 bg-white text-gray-500'>
                  New to IETE?
                </span>
              </div>
            </div>
            <div className='mt-6'>
              <Link
                to='/signup'
                className='w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-blue-600  hover:bg-gray-50'
              >
                Join now
              </Link>
            </div>
            <div className='mt-6 grid grid-cols-2 gap-4'>
              <button
                onClick={() => handleLoginTypeChange("student")}
                className='w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-blue-600  hover:bg-gray-50'
              >
                Student Login
              </button>
              <button
                onClick={() => handleLoginTypeChange("Teacher")}
                className='w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-blue-600  hover:bg-gray-50'
              >
                Teacher Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
