import { useState } from 'react';
import './App.css';

// 1. Use a single state object for form data
interface AuthForm {
  username: string;
  email: string;
  password: string;
}

function App() {
  // 2. Use a single state variable for view mode
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [formData, setFormData] = useState<AuthForm>({
    username: '',
    email: '',
    password: '',
  });

  // Handler for all input changes (implements controlled components)
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 3. Centralized submission handler with event.preventDefault()
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // CRITICAL: Stop the page from reloading

    // Determine the action based on the current mode
    if (mode === 'signup') {
      console.log('Submitting Signup:', formData);
      // **TODO: Call your signup API endpoint here**
    } else {
      console.log('Submitting Login:', formData.email, formData.password);
      // **TODO: Call your login API endpoint here**
    }

    // Clear the password field after submission attempt for security
    setFormData((prev) => ({ ...prev, password: '' }));
  };

  const isLoginMode = mode === 'login';

  return (
    // Attach the submit handler to the form
    <form onSubmit={handleSubmit}>
      <h2>{isLoginMode ? 'Login' : 'Sign Up'}</h2>

      {/* Conditional rendering based on mode */}
      {!isLoginMode && (
        <div>
          <label htmlFor='username'>UserName:</label>
          <input
            type='text'
            name='username'
            id='username'
            value={formData.username}
            onChange={handleChange}
          />
        </div>
      )}

      <div>
        <label htmlFor='email'>Email:</label>
        <input
          type='email'
          name='email'
          id='email'
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor='password'>Password:</label>
        <input
          type='password'
          name='password'
          id='password'
          value={formData.password}
          onChange={handleChange}
        />
      </div>

      <div>
        {/* Button to submit the form */}
        <button type='submit'>{isLoginMode ? 'Login' : 'Sign Up'}</button>

        {/* Buttons to switch modes (type="button" prevents submission) */}
        <button
          type='button'
          onClick={() => setMode(isLoginMode ? 'signup' : 'login')}
        >
          {isLoginMode ? 'Switch to Sign Up' : 'Switch to Login'}
        </button>
      </div>
    </form>
  );
}

export default App;
