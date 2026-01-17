import Header from './components/Header'
import Footer from './components/Footer'
import CustomerTable from './components/CustomerTable'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <CustomerTable />
      </main>
      <Footer />
    </div>
  )
}

export default App
