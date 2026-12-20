// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders marblemint title', () => {
    render(<App />);
    const titleElement = screen.getByText(/marblemint/i);
    expect(titleElement).toBeInTheDocument();
});
