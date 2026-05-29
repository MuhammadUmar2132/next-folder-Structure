import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginPage from '../page';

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
  Storage.prototype.setItem = jest.fn();
});

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe('LoginPage', () => {
  describe('rendering', () => {
    it('renders the heading and subtitle', () => {
      render(<LoginPage />);
      expect(screen.getByText('Welcome Back')).toBeInTheDocument();
      expect(screen.getByText('Please sign in to your account')).toBeInTheDocument();
    });

    it('renders email and password inputs', () => {
      render(<LoginPage />);
      expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('••••••••')).toBeInTheDocument();
    });

    it('renders the sign in button', () => {
      render(<LoginPage />);
      expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument();
    });

    it('renders the remember me checkbox', () => {
      render(<LoginPage />);
      expect(screen.getByLabelText('Remember me')).toBeInTheDocument();
    });

    it('renders the forgot password link', () => {
      render(<LoginPage />);
      expect(screen.getByText('Forgot password?')).toBeInTheDocument();
    });

    it('renders the sign up link pointing to /register', () => {
      render(<LoginPage />);
      const signUpLink = screen.getByText('Sign up now');
      expect(signUpLink).toBeInTheDocument();
      expect(signUpLink.closest('a')).toHaveAttribute('href', '/register');
    });

    it('renders the back to home link', () => {
      render(<LoginPage />);
      const backLink = screen.getByText('← Back to Home');
      expect(backLink.closest('a')).toHaveAttribute('href', '/');
    });

    it('renders the folder path guide', () => {
      render(<LoginPage />);
      expect(screen.getByText('/app/(auth)/login/page.tsx')).toBeInTheDocument();
    });

    it('does not display error or success messages initially', () => {
      render(<LoginPage />);
      expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/success/i)).not.toBeInTheDocument();
    });
  });

  describe('form interaction', () => {
    it('updates email field on user input', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      render(<LoginPage />);
      const emailInput = screen.getByPlaceholderText('you@example.com');
      await user.type(emailInput, 'test@example.com');
      expect(emailInput).toHaveValue('test@example.com');
    });

    it('updates password field on user input', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      render(<LoginPage />);
      const passwordInput = screen.getByPlaceholderText('••••••••');
      await user.type(passwordInput, 'mypassword');
      expect(passwordInput).toHaveValue('mypassword');
    });

    it('toggles the remember me checkbox', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      render(<LoginPage />);
      const checkbox = screen.getByLabelText('Remember me');
      expect(checkbox).not.toBeChecked();
      await user.click(checkbox);
      expect(checkbox).toBeChecked();
    });
  });

  describe('form submission – success', () => {
    it('sends correct data to /api/auth/login on submit', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: '1', email: 'test@example.com' }),
      });

      render(<LoginPage />);
      await user.type(screen.getByPlaceholderText('you@example.com'), 'test@example.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'pass123');
      await user.click(screen.getByRole('button', { name: 'Sign In' }));

      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledWith('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: 'test@example.com', password: 'pass123' }),
        });
      });
    });

    it('displays success message on successful login', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: '1', email: 'test@example.com' }),
      });

      render(<LoginPage />);
      await user.type(screen.getByPlaceholderText('you@example.com'), 'test@example.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'pass123');
      await user.click(screen.getByRole('button', { name: 'Sign In' }));

      await waitFor(() => {
        expect(screen.getByText('Login successful! Redirecting...')).toBeInTheDocument();
      });
    });

    it('saves user data to localStorage on success', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      const userData = { id: '1', email: 'test@example.com' };
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => userData,
      });

      render(<LoginPage />);
      await user.type(screen.getByPlaceholderText('you@example.com'), 'test@example.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'pass123');
      await user.click(screen.getByRole('button', { name: 'Sign In' }));

      await waitFor(() => {
        expect(localStorage.setItem).toHaveBeenCalledWith('user', JSON.stringify(userData));
      });
    });

    it('redirects to home after 1500ms on success', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: '1' }),
      });

      render(<LoginPage />);
      await user.type(screen.getByPlaceholderText('you@example.com'), 'test@example.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'pass123');
      await user.click(screen.getByRole('button', { name: 'Sign In' }));

      await waitFor(() => {
        expect(screen.getByText('Login successful! Redirecting...')).toBeInTheDocument();
      });

      expect(mockPush).not.toHaveBeenCalled();
      jest.advanceTimersByTime(1500);
      expect(mockPush).toHaveBeenCalledWith('/');
    });
  });

  describe('form submission – server error', () => {
    it('displays server error message when login fails', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        json: async () => ({ message: 'Invalid credentials' }),
      });

      render(<LoginPage />);
      await user.type(screen.getByPlaceholderText('you@example.com'), 'bad@example.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'wrong');
      await user.click(screen.getByRole('button', { name: 'Sign In' }));

      await waitFor(() => {
        expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
      });
    });

    it('falls back to default error when server provides no message', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        json: async () => ({}),
      });

      render(<LoginPage />);
      await user.type(screen.getByPlaceholderText('you@example.com'), 'bad@example.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'wrong');
      await user.click(screen.getByRole('button', { name: 'Sign In' }));

      await waitFor(() => {
        expect(screen.getByText('Login failed')).toBeInTheDocument();
      });
    });

    it('does not redirect on failed login', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        json: async () => ({ message: 'fail' }),
      });

      render(<LoginPage />);
      await user.type(screen.getByPlaceholderText('you@example.com'), 'a@b.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'x');
      await user.click(screen.getByRole('button', { name: 'Sign In' }));

      await waitFor(() => {
        expect(screen.getByText('fail')).toBeInTheDocument();
      });
      jest.advanceTimersByTime(5000);
      expect(mockPush).not.toHaveBeenCalled();
    });

    it('does not save to localStorage on failed login', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        json: async () => ({ message: 'fail' }),
      });

      render(<LoginPage />);
      await user.type(screen.getByPlaceholderText('you@example.com'), 'a@b.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'x');
      await user.click(screen.getByRole('button', { name: 'Sign In' }));

      await waitFor(() => {
        expect(screen.getByText('fail')).toBeInTheDocument();
      });
      expect(localStorage.setItem).not.toHaveBeenCalled();
    });
  });

  describe('form submission – network error', () => {
    it('displays generic error when fetch throws', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      render(<LoginPage />);
      await user.type(screen.getByPlaceholderText('you@example.com'), 'a@b.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'x');
      await user.click(screen.getByRole('button', { name: 'Sign In' }));

      await waitFor(() => {
        expect(screen.getByText('An error occurred during login')).toBeInTheDocument();
      });
    });
  });

  describe('loading state', () => {
    it('shows "Signing In..." and disables button during submission', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      let resolveFetch: (value: unknown) => void;
      (global.fetch as jest.Mock).mockReturnValueOnce(
        new Promise((resolve) => {
          resolveFetch = resolve;
        })
      );

      render(<LoginPage />);
      await user.type(screen.getByPlaceholderText('you@example.com'), 'a@b.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'x');
      await user.click(screen.getByRole('button', { name: 'Sign In' }));

      expect(screen.getByRole('button', { name: 'Signing In...' })).toBeDisabled();

      resolveFetch!({ ok: true, json: async () => ({}) });
      await waitFor(() => {
        expect(screen.getByRole('button', { name: 'Sign In' })).not.toBeDisabled();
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

      render(<LoginPage />);
      await user.type(screen.getByPlaceholderText('you@example.com'), 'a@b.com');
      await user.type(screen.getByPlaceholderText('••••••••'), 'x');
      await user.click(screen.getByRole('button', { name: 'Sign In' }));

      await waitFor(() => {
        expect(screen.getByText('First error')).toBeInTheDocument();
      });

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        json: async () => ({ message: 'Second error' }),
      });

      await user.click(screen.getByRole('button', { name: 'Sign In' }));

      await waitFor(() => {
        expect(screen.queryByText('First error')).not.toBeInTheDocument();
        expect(screen.getByText('Second error')).toBeInTheDocument();
      });
    });
  });
});
