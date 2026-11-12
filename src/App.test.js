import { Provider } from 'react-redux';
import { legacy_createStore as createStore } from 'redux';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import reducer from './Redux/Reducer';

function renderApp() {
  const store = createStore(reducer);
  return render(
    <Provider store={store}>
      <App />
    </Provider>
  );
}

test('shows the starting collection and dashboard totals', () => {
  renderApp();

  expect(screen.getByText('Potion de Soin Mineur')).toBeInTheDocument();
  expect(screen.getByText('Élixir de Vision Arcane')).toBeInTheDocument();
  expect(screen.getByText("Bouclier d'Astralée")).toBeInTheDocument();
  expect(screen.getByText('650 PO')).toBeInTheDocument();
});

test('adds a potion and filters by category', () => {
  renderApp();

  fireEvent.change(screen.getByLabelText('Nom de la potion'), {
    target: { value: 'Élixir du test' },
  });
  fireEvent.change(screen.getByLabelText('Prix en pièces d’or'), {
    target: { value: '75' },
  });
  fireEvent.click(screen.getByRole('button', { name: /ajouter à l’atelier/i }));
  expect(screen.getByText('Élixir du test')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /soin/i }));
  expect(screen.getByText('Potion de Soin Mineur')).toBeInTheDocument();
  expect(screen.queryByText('Élixir du test')).not.toBeInTheDocument();
});

test('reset restores the starting collection and clears search', () => {
  renderApp();
  fireEvent.change(screen.getByRole('searchbox'), {
    target: { value: 'not found' },
  });
  expect(screen.getByText('Aucune potion trouvée')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /réinitialiser l’atelier/i }));
  expect(screen.getByText('Potion de Soin Mineur')).toBeInTheDocument();
  expect(screen.getByRole('searchbox')).toHaveValue('');
});
