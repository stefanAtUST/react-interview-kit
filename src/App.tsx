import './App.css'
import Header from './components/header/Header';
import { ThemeProvider } from './components/header/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <Header />
      <h1>React Interview Kit</h1>
    </ThemeProvider>
  );
}

export default App;
