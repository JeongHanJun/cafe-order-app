import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CartProvider } from '../context/CartContext.jsx';
import MenuListPage from '../pages/MenuListPage.jsx';
import Header from '../components/Header.jsx';
import { MOCK_MENUS } from '../api/mockData.js';

vi.mock('../api/client.js', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    fetchMenus: vi.fn(async (category) =>
      category && category !== 'ALL' ? MOCK_MENUS.filter((m) => m.category === category) : MOCK_MENUS,
    ),
  };
});

function renderPage() {
  return render(
    <MemoryRouter>
      <CartProvider>
        <Header />
        <MenuListPage />
      </CartProvider>
    </MemoryRouter>,
  );
}

describe('MenuListPage', () => {
  it('renders menus and filters by category', async () => {
    renderPage();
    expect(await screen.findByText('아메리카노')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: '디저트' }));
    expect(await screen.findByText('치즈케이크')).toBeInTheDocument();
    expect(screen.queryByText('아메리카노')).not.toBeInTheDocument();
  });

  it('shows sold-out label instead of add button', async () => {
    renderPage();
    expect(await screen.findByText('콜드브루')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '콜드브루 담기' })).not.toBeInTheDocument();
    expect(screen.getByText('품절')).toBeInTheDocument();
  });

  it('updates cart badge when adding a menu', async () => {
    renderPage();
    fireEvent.click(await screen.findByRole('button', { name: '아메리카노 담기' }));
    fireEvent.click(screen.getByRole('button', { name: '카페라떼 담기' }));
    expect(screen.getByLabelText('장바구니')).toHaveTextContent('2');
  });
});
