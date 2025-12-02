import { NavLink } from 'react-router';

const Navbar = () => {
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
        <button className='rounded-md px-4 py-2 outline-none hover:text-slate-300 bg-transparent border border-white font-semibold transition-colors cursor-pointer '>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
