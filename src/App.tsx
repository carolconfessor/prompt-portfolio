import { Header, Footer } from './components/layout';
import { Hero, Features, Testimonial, Newsletter } from './components/features';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.app}>
      <Header />
      
      <main className={styles.main}>
        <Hero />
        <Features />
        <Testimonial />
        <Newsletter />
      </main>
      
      <Footer />
    </div>
  );
}

export default App
