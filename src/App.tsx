// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import "./App.css";
import PageLayout from "./components/layout/PageLayout";

function App() {
  return (
    <PageLayout>
      <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900">
          Welcome to Product Dashboard
        </h2>
        <p className="mt-2 text-gray-500">Responsive Layout Ready 🚀</p>
      </div>
    </PageLayout>
  );
}

export default App;
