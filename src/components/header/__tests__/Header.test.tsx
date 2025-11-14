import { render, screen, waitFor } from '@testing-library/react'
import { beforeAll, describe, expect, it, vi, type Mock } from "vitest";
import { userEvent } from '@testing-library/user-event'
import Header from '../Header'
import { ThemeProvider } from '../ThemeContext'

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

            render(
                <ThemeProvider>
                    <Header />
                </ThemeProvider>
            )

            expect(localStorageMock.getItem).toHaveBeenCalledWith('darkMode');
            expect(screen.getByTestId('theme-toggle-button')).toBeInTheDocument()
            expect(screen.getByTestId('theme-toggle-button')).toHaveTextContent('Light')
        });

        it('toggles dark mode when button is clicked', async () => {
            const user = userEvent.setup();
            const localStorageMock = localStorage;
            (localStorageMock.getItem as Mock).mockReturnValue('true');

            render(
                <ThemeProvider>
                    <Header />
                </ThemeProvider>
            );

            const toggleButton = screen.getByTestId('theme-toggle-button');
            expect(screen.getByTestId('theme-toggle-button')).toHaveTextContent('Light')
            await user.click(toggleButton);

            await waitFor(() => {
                expect(localStorageMock.setItem).toHaveBeenCalledWith('darkMode', 'true');
                expect(screen.getByTestId('theme-toggle-button')).toHaveTextContent('Dark')
            });
        });
    });
})
