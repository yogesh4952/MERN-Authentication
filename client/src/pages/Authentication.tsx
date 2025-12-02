import React, { useEffect, useState } from 'react';
import myImage from '../assets/nasa-rTZW4f02zY8-unsplash.jpg';
import toast, { Toaster } from 'react-hot-toast';
import axiosInstance from '../axiosInstance.ts';
import { useNavigate } from 'react-router';

const Authentication = () => {
  const [mode, setMode] = useState<'login' | 'signup'>(() => {
    const savedMode = localStorage.getItem('mode') as 'login' | 'signup';
    return savedMode || 'login';
  });
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const navigate = useNavigate();

  const handleSumbit = (e: React.FormEvent) => {
    e.preventDefault();
    setName('');
    setEmail('');
    setPassword('');
  };

  console.log(name);
  const handleLogin = async () => {
    try {
      const response = await axiosInstance.post(
        '/auth/login',
        {
          email,
          password,
        },
        { withCredentials: true }
      );

      if (response.statusText === 'OK') {
        navigate('/home');
        toast.success('Login Successfull');
      } else {
        toast.error('Error while login');
      }
    } catch (error) {
      if (error instanceof Error) toast.error(error.message);
      toast.error('Internal server error');
    }
  };

  const handleSignup = async () => {
    try {
      const response = await axiosInstance.post(
        '/auth/signup',
        {
          name,
          email,
          password,
        },
        { withCredentials: true }
      );

      if (response.statusText === 'OK') {
        toast.success('Account created successfully');
        setMode('login');
      } else {
        toast.error('Error while login');
      }
    } catch (error) {
      if (error instanceof Error) toast.error(error.message);
      else toast.error('Internal server Error');
    }
  };

  useEffect(() => {
    localStorage.setItem('mode', mode);
  }, [mode]);

  return (
    <div className='flex bg-slate-900 text-white '>
      <div>
        <Toaster />
      </div>
      {/* Left */}
      <div className='w-[50vw] px-4 py-2 mt-10'>
        <h1 className='text-right'>
          {mode === 'login' ? (
            <>
              Create new account{' '}
              <button
                className='text-blue-500 cursor-pointer'
                onClick={() => {
                  setMode('signup');
                }}
              >
                SignUp
              </button>
            </>
          ) : (
            <>
              Already member?{' '}
              <button
                className='text-blue-500 cursor-pointer'
                onClick={() => {
                  setMode('login');
                }}
              >
                login
              </button>
            </>
          )}
        </h1>

        <form onSubmit={handleSumbit} className='mt-16 ml-10 '>
          <h1 className='text-3xl font-medium capitalize mb-5 underline '>
            {mode}
          </h1>

          {mode === 'login' ? (
            <></>
          ) : (
            <>
              <label htmlFor='name' className='text-lg '>
                Name:
              </label>
              <br />
              <input
                className='border-2 outline-none rounded-lg w-[60%] px-4 py-1 focus:border-blue-700'
                type='text'
                name='name'
                value={name}
                id='name'
                onChange={(e) => setName(e.target.value)}
              />
            </>
          )}

          <div className='mt-4'>
            <label htmlFor='email' className='text-lg'>
              Email:
            </label>
            <br />
            <input
              className='border-2 outline-none rounded-lg px-4 py-1 focus:border-blue-700 w-[60%]'
              type='email'
              name='email'
              id='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className='mt-4'>
            <label htmlFor='password' className='text-lg'>
              password:
            </label>
            <br />
            <input
              className='border-2 outline-none rounded-lg px-4 py-1 focus:border-blue-700 w-[60%]'
              type='password'
              name='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              id='password'
              required
            />
          </div>

          <button
            type='submit'
            onClick={mode === 'login' ? handleLogin : handleSignup}
            className='px-4 py-2 border  mt-5 text-lg capitalize cursor-pointer hover:bg-blue-500 hover:text-white hover:border-none rounded-xl shadow-2xl'
          >
            {mode}
          </button>
        </form>
      </div>

      {/* Right */}
      <div className='w-[50vw] h-screen '>
        <img
          src={myImage}
          alt='Loading...'
          className='list-image-none bg-center bg-contain w-full h-full'
        />
      </div>
    </div>
  );
};

export default Authentication;
