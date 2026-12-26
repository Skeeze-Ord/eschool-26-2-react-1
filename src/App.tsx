import Header from "./components/Header/Header.tsx";
import Container from "./components/Container/Container.tsx";
import BookOrder from "./components/BookOrder/BookOrder.tsx";
import Timer from './components/Timer/Timer.tsx'
import Quotes from './components/Quotes/Quotes.tsx'
import Cards from './components/Cards/Cards.tsx'

function App() {
    return (
        <>
            <main>
                <Header/>
                <Container/>
                <BookOrder/>
                <Cards/>
                <Timer/>
                <Quotes/>
            </main>
        </>
    )
}

export default App
