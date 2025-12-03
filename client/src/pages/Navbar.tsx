import { NavLink, useNavigate } from 'react-router';
import axiosInstance from '../axiosInstance';
import toast from 'react-hot-toast';

const Navbar = () => {
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      const response = await axiosInstance.post('/auth/logout');
      if (response.data.success) {
        toast.success(response.data.message);
        navigate('/login');
      } else toast.error('Unable to logout');
    } catch (error) {
      if (error instanceof Error) toast.error(error.message);
      toast.error('Internal server error');
    }
  };
  return (
    <nav className='w-screen flex justify-around items-center font-semibold text-lg shadow-lg fixed top-0 left-0 pt-5'>
      <div>
        <ul className='flex gap-5 font-light'>
          <NavLink className='hover:text-slate-300' to={'/home'}>
            Home
          </NavLink>

          <NavLink className='hover:text-slate-300' to={'/about'}>
            About
          </NavLink>

          <NavLink className='hover:text-slate-300' to={'/downloads'}>
            Downloads
          </NavLink>

          <NavLink className='hover:text-slate-300' to={'/blogs'}>
            Blogs
          </NavLink>
        </ul>
      </div>
      <div>
        <button
          className='rounded-md px-4 py-2 outline-none hover:text-slate-300 bg-transparent border border-white font-semibold transition-colors cursor-pointer '
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
