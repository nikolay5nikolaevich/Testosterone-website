import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import App from './App';

describe('Vital Context routes', () => {
  it('renders the formula background on the home page', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(document.querySelector('.ambient-stage')).not.toBeNull();
    expect(document.querySelector('.ambient-formula')).not.toBeNull();
    expect(document.querySelector('.ambient-binocular')).toBeNull();
  });

  it('renders the binocular background on the research page', () => {
    render(
      <MemoryRouter initialEntries={['/research']}>
        <App />
      </MemoryRouter>
    );

    expect(document.querySelector('.ambient-stage')).not.toBeNull();
    expect(document.querySelector('.ambient-binocular')).not.toBeNull();
    expect(document.querySelector('.ambient-formula')).toBeNull();
  });

  it('does not render ambient background on the faq page', () => {
    render(
      <MemoryRouter initialEntries={['/faq']}>
        <App />
      </MemoryRouter>
    );

    expect(document.querySelector('.ambient-stage')).toBeNull();
  });

  it('shows the brand in the layout', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText(/vital context/i)).toBeInTheDocument();
  });

  it('marks the application shell with the brutal dossier theme', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(document.querySelector('.site-shell[data-theme="brutal-dossier"]')).not.toBeNull();
  });

  it('renders the research page heading', () => {
    render(
      <MemoryRouter initialEntries={['/research']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /исследования и наблюдения/i })).toBeInTheDocument();
  });

  it('renders at least four research cards', () => {
    render(
      <MemoryRouter initialEntries={['/research']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getAllByTestId('research-card')).toHaveLength(4);
  });

  it('shows the medical disclaimer on the faq page', () => {
    render(
      <MemoryRouter initialEntries={['/faq']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText(/не заменяет консультацию врача/i)).toBeInTheDocument();
  });
  it('renders a separate meta row for each featured card category', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(document.querySelectorAll('.featured-card__meta')).toHaveLength(3);
  });
});
