import Navbar from '../pages/Navbar';
import campNou from '../assets/camp.jpg';
const Home = () => {
  return (
    <div className=' text-white h-screen overflow-hidden'>
      <Navbar />

      <div className='h-full w-full'>
        <img src={campNou} className='bg-bottom bg-contain' alt='Loading' />
      </div>
    </div>
  );
};

export default Home;
