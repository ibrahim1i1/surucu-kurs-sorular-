import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import QuizPage from './pages/QuizPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* الصفحة الرئيسية فيها الأزرار السبعة */}
        <Route path="/" element={<Home />} />

        {/* صفحة أي درس حسب رقمه */}
        <Route path="/lesson/:id" element={<QuizPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;