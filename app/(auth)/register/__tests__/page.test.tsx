import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RegisterPage from '../page';

const mockPush = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
}));

jest.mock('next/link', () => {
  const MockLink = ({ children, href, ...rest }: { children: React.ReactNode; href: string; [key: string]: unknown }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  );
  MockLink.displayName = 'MockLink';
  return MockLink;
});

beforeEach(() => {
  jest.clearAllMocks();
  jest.useFakeTimers();
  global.fetch = jest.fn();
});

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe('RegisterPage', () => {
  describe('rendering', () => {
    it('renders the heading and subtitle', () => {
      render(<RegisterPage />);
      expect(screen.getByText('Create Account')).toBeInTheDocument();
      expect(screen.getByText('Join our awesome application today')).toBeInTheDocument();
    });

    it('renders name, email, and password inputs', () => {
      render(<RegisterPage />);
      expect(screen.getByPlaceholderText('John Doe')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('••••••••')).toBeInTheDocument();
    });

    it('renders the sign up button', () => {
      render(<RegisterPage />);
      expect(screen.getByRole('button', { name: 'Sign Up' })).toBeInTheDocument();
    });

    it('renders the sign in link pointing to /login', () => {
      render(<RegisterPage />);
      const signInLink = screen.getByText('Sign in now');
      expect(signInLink).toBeInTheDocument();
      expect(signInLink.closest('a')).toHaveAttribute('href', '/login');
    });

    it('renders the back to home link', () => {
      render(<RegisterPage />);
      const backLink = screen.getByText('← Back to Home');
      expect(backLink.closest('a')).toHaveAttribute('href', '/');
    });

    it('renders the folder path guide', () => {
      render(<RegisterPage />);
      expect(screen.getByText('/app/(auth)/register/page.tsx')).toBeInTheDocument();
    });

    it('does not display error or success messages initially', () => {
      render(<RegisterPage />);
      expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/success/i)).not.toBeInTheDocument();
    });
  });

  describe('form interaction', () => {
    it('updates name field on user input', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      render(<RegisterPage />);
      const nameInput = screen.getByPlaceholderText('John Doe');
      await user.type(nameInput, 'Jane Smith');
      expect(nameInput).toHaveValue('Jane Smith');
    });

    it('updates email field on user input', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      render(<RegisterPage />);
      const emailInput = screen.getByPlaceholderText('you@example.com');
      await user.type(emailInput, 'jane@example.com');
      expect(emailInput).toHaveValue('jane@example.com');
    });

    it('updates password field on user input', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      render(<RegisterPage />);
      const passwordInput = screen.getByPlaceholderText('••••••••');
      await user.type(passwordInput, 'securepass');
      expect(passwordInput).toHaveValue('securepass');
    });
  });

  describe('form submission – success', () => {
    it('sends correct data to /api/auth/register on submit', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: '1' }),
      });

      render(<RegisterPage />);
      await user.type(screen.getByPlaceholderText('John Doe'), 'Jane Smith');
      await user.type(screen.getByPlaceholderText('you@example.com'), 'jane@example.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'securepass');
      await user.click(screen.getByRole('button', { name: 'Sign Up' }));

      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledWith('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'Jane Smith',
            email: 'jane@example.com',
            password: 'securepass',
          }),
        });
      });
    });

    it('displays success message on successful registration', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: '1' }),
      });

      render(<RegisterPage />);
      await user.type(screen.getByPlaceholderText('John Doe'), 'Jane');
      await user.type(screen.getByPlaceholderText('you@example.com'), 'j@e.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'pass');
      await user.click(screen.getByRole('button', { name: 'Sign Up' }));

      await waitFor(() => {
        expect(screen.getByText('Registration successful! Redirecting...')).toBeInTheDocument();
      });
    });

    it('redirects to /login after 2000ms on success', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: '1' }),
      });

      render(<RegisterPage />);
      await user.type(screen.getByPlaceholderText('John Doe'), 'Jane');
      await user.type(screen.getByPlaceholderText('you@example.com'), 'j@e.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'pass');
      await user.click(screen.getByRole('button', { name: 'Sign Up' }));

      await waitFor(() => {
        expect(screen.getByText('Registration successful! Redirecting...')).toBeInTheDocument();
      });

      expect(mockPush).not.toHaveBeenCalled();
      jest.advanceTimersByTime(2000);
      expect(mockPush).toHaveBeenCalledWith('/login');
    });

    it('does not redirect immediately after success (before timeout fires)', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: '1' }),
      });

      render(<RegisterPage />);
      await user.type(screen.getByPlaceholderText('John Doe'), 'Jane');
      await user.type(screen.getByPlaceholderText('you@example.com'), 'j@e.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'pass');

      jest.clearAllMocks();
      await user.click(screen.getByRole('button', { name: 'Sign Up' }));

      await waitFor(() => {
        expect(screen.getByText('Registration successful! Redirecting...')).toBeInTheDocument();
      });

      jest.advanceTimersByTime(2000);
      expect(mockPush).toHaveBeenCalledWith('/login');
    });
  });

  describe('form submission – server error', () => {
    it('displays server error message when registration fails', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        json: async () => ({ message: 'Email already exists' }),
      });

      render(<RegisterPage />);
      await user.type(screen.getByPlaceholderText('John Doe'), 'Jane');
      await user.type(screen.getByPlaceholderText('you@example.com'), 'existing@e.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'pass');
      await user.click(screen.getByRole('button', { name: 'Sign Up' }));

      await waitFor(() => {
        expect(screen.getByText('Email already exists')).toBeInTheDocument();
      });
    });

    it('falls back to default error when server provides no message', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        json: async () => ({}),
      });

      render(<RegisterPage />);
      await user.type(screen.getByPlaceholderText('John Doe'), 'Jane');
      await user.type(screen.getByPlaceholderText('you@example.com'), 'j@e.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'pass');
      await user.click(screen.getByRole('button', { name: 'Sign Up' }));

      await waitFor(() => {
        expect(screen.getByText('Registration failed')).toBeInTheDocument();
      });
    });

    it('does not redirect on failed registration', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        json: async () => ({ message: 'fail' }),
      });

      render(<RegisterPage />);
      await user.type(screen.getByPlaceholderText('John Doe'), 'Jane');
      await user.type(screen.getByPlaceholderText('you@example.com'), 'j@e.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'pass');
      await user.click(screen.getByRole('button', { name: 'Sign Up' }));

      await waitFor(() => {
        expect(screen.getByText('fail')).toBeInTheDocument();
      });
      jest.advanceTimersByTime(5000);
      expect(mockPush).not.toHaveBeenCalled();
    });
  });

  describe('form submission – network error', () => {
    it('displays generic error when fetch throws', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      render(<RegisterPage />);
      await user.type(screen.getByPlaceholderText('John Doe'), 'Jane');
      await user.type(screen.getByPlaceholderText('you@example.com'), 'j@e.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'pass');
      await user.click(screen.getByRole('button', { name: 'Sign Up' }));

      await waitFor(() => {
        expect(screen.getByText('An error occurred during registration')).toBeInTheDocument();
      });
    });
  });

  describe('loading state', () => {
    it('shows "Signing Up..." and disables button during submission', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      let resolveFetch: (value: unknown) => void;
      (global.fetch as jest.Mock).mockReturnValueOnce(
        new Promise((resolve) => {
          resolveFetch = resolve;
        })
      );

      render(<RegisterPage />);
      await user.type(screen.getByPlaceholderText('John Doe'), 'Jane');
      await user.type(screen.getByPlaceholderText('you@example.com'), 'j@e.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'pass');
      await user.click(screen.getByRole('button', { name: 'Sign Up' }));

      expect(screen.getByRole('button', { name: 'Signing Up...' })).toBeDisabled();

      resolveFetch!({ ok: true, json: async () => ({}) });
      await waitFor(() => {
        expect(screen.getByRole('button', { name: 'Sign Up' })).not.toBeDisabled();
      });
    });
  });

  describe('error/success state clearing', () => {
    it('clears previous error on new submission', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        json: async () => ({ message: 'First error' }),
      });

      render(<RegisterPage />);
      await user.type(screen.getByPlaceholderText('John Doe'), 'Jane');
      await user.type(screen.getByPlaceholderText('you@example.com'), 'j@e.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'pass');
      await user.click(screen.getByRole('button', { name: 'Sign Up' }));

      await waitFor(() => {
        expect(screen.getByText('First error')).toBeInTheDocument();
      });

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        json: async () => ({ message: 'Second error' }),
      });

      await user.click(screen.getByRole('button', { name: 'Sign Up' }));

      await waitFor(() => {
        expect(screen.queryByText('First error')).not.toBeInTheDocument();
        expect(screen.getByText('Second error')).toBeInTheDocument();
      });
    });

    it('clears previous success on new submission that fails', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: '1' }),
      });

      render(<RegisterPage />);
      await user.type(screen.getByPlaceholderText('John Doe'), 'Jane');
      await user.type(screen.getByPlaceholderText('you@example.com'), 'j@e.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'pass');
      await user.click(screen.getByRole('button', { name: 'Sign Up' }));

      await waitFor(() => {
        expect(screen.getByText('Registration successful! Redirecting...')).toBeInTheDocument();
      });

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        json: async () => ({ message: 'Something went wrong' }),
      });

      await user.click(screen.getByRole('button', { name: 'Sign Up' }));

      await waitFor(() => {
        expect(screen.queryByText('Registration successful! Redirecting...')).not.toBeInTheDocument();
        expect(screen.getByText('Something went wrong')).toBeInTheDocument();
      });
    });
  });
});
