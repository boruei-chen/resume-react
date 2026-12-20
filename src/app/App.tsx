import { Provider as ReactReduxProvider } from 'react-redux';
import { GlobalStyle } from '@/assets/styles/styled-components/globalStyle';
import Site from '@/app/shared/layouts/Site';
import store from '@/app/store';
import AppRoutes from './AppRoutes';

const App = () => (
  <ReactReduxProvider store={store}>
    <GlobalStyle />
    <Site>
      <AppRoutes />
    </Site>
  </ReactReduxProvider>
);

export default App;
