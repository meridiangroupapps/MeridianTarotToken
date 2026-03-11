import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { ReadingProvider } from "@/context/ReadingContext";
import { 
  HomePage, 
  SpreadSelectorPage, 
  ReadingPage, 
  SettingsPage, 
  SavedReadingsPage 
} from "@/pages";

function App() {
  return (
    <ThemeProvider>
      <ReadingProvider>
        <BrowserRouter>
          <div className="App">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/spreads" element={<SpreadSelectorPage />} />
              <Route path="/reading" element={<ReadingPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/saved" element={<SavedReadingsPage />} />
            </Routes>
          </div>
        </BrowserRouter>
      </ReadingProvider>
    </ThemeProvider>
  );
}

export default App;
