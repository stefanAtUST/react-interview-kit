import { render, screen, waitFor } from '@testing-library/react'
import { beforeAll, describe, expect, it, vi, type Mock } from "vitest";
import { userEvent } from '@testing-library/user-event'
import Header from '../Header'

describe('Header.tsx', () => {
    beforeAll(() => {
        const localStorageMock = {
            getItem: vi.fn(),
            setItem: vi.fn(),
        };
        vi.stubGlobal('localStorage', localStorageMock);
    })

    describe('Dark Mode', () => {
        it('initializes dark mode from localStorage', () => {
            const localStorageMock = localStorage;
            (localStorageMock.getItem as Mock).mockReturnValue('true');

            render(<Header />)

            expect(localStorageMock.getItem).toHaveBeenCalledWith('darkMode');
            expect(screen.getByRole('button', { name: /Toggle dark mode/ })).toBeInTheDocument()
            expect(screen.getByRole('button', { name: /Toggle dark mode/ })).toHaveTextContent('Light')
        });

        it('toggles dark mode when button is clicked', async () => {
            const user = userEvent.setup();
            const localStorageMock = localStorage;
            (localStorageMock.getItem as Mock).mockReturnValue('true');

            render(<Header />);

            const toggleButton = screen.getByRole('button', { name: /Toggle dark mode/ });
            expect(screen.getByRole('button', { name: /Toggle dark mode/ })).toHaveTextContent('Light')
            await user.click(toggleButton);

            await waitFor(() => {
                expect(localStorageMock.setItem).toHaveBeenCalledWith('darkMode', 'true');
                expect(screen.getByRole('button', { name: /Toggle dark mode/ })).toHaveTextContent('Dark')
            });
        });
    });
})
