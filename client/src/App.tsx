import { Navigate, Route, Routes } from 'react-router';
import './App.css';
import Authentication from './pages/Authentication';
import Home from './components/Home';

const App = () => {
  return (
    <div>
      <Routes>
        <Route index element={<Navigate to='/login' replace />} />

        <Route index path='/login' element={<Authentication />} />

        <Route path='/home' element={<Home />} />
      </Routes>
    </div>
  );
};

export default App;
