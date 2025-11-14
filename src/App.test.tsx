import { render, screen, waitFor } from '@testing-library/react'
import App from './App'
import { beforeAll, describe, expect, it, vi, type Mock } from 'vitest'
import { userEvent } from '@testing-library/user-event'

describe('App', () => {
  it('renders the App component', () => {
    render(<App />)
    screen.debug(); // prints out the jsx in the App component unto the command line
  })

  /**
   * These should be added to the Header.test.ts but since there is 
   * some error with the rendered I've included these here for the 
   * sake of the coding assessment.
   */
  describe('Dark Mode', () => {
    beforeAll(() => {
      const localStorageMock = {
        getItem: vi.fn(),
        setItem: vi.fn(),
      };
      vi.stubGlobal('localStorage', localStorageMock);
    })

    it('initializes dark mode from localStorage', () => {
      const localStorageMock = localStorage;
      (localStorageMock.getItem as Mock).mockReturnValue('true');

      render(<App />)

      expect(localStorageMock.getItem).toHaveBeenCalledWith('darkMode');
      expect(screen.getByRole('button', { name: /Toggle dark mode/ })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /Toggle dark mode/ })).toHaveTextContent('Light')
    });

    it('toggles dark mode when button is clicked', async () => {
      const user = userEvent.setup();
      const localStorageMock = localStorage;
      (localStorageMock.getItem as Mock).mockReturnValue('true');

      render(<App />);

      const toggleButton = screen.getByRole('button', { name: /Toggle dark mode/ });
      expect(screen.getByRole('button', { name: /Toggle dark mode/ })).toHaveTextContent('Light')
      await user.click(toggleButton);

      await waitFor(() => {
        expect(localStorageMock.setItem).toHaveBeenCalledWith('darkMode', 'true');
        expect(screen.getByRole('button', { name: /Toggle dark mode/ })).toHaveTextContent('Dark')
      });
    });
  })
})
