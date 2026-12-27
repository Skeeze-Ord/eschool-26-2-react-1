import Header from "./components/Header/Header.tsx";
import Container from "./components/Container/Container.tsx";
import BookOrder from "./components/BookOrder/BookOrder.tsx";
import Timer from './components/Timer/Timer.tsx'
import Quotes from './components/Quotes/Quotes.tsx'
import CardsControlled from './components/Cards/CardsControlled/CardsControlled.tsx'
import CardsUncontrolled from './components/Cards/CardsUncontrolled/CardsUncontrolled.tsx'

function App() {
    return (
        <>
            <Header/>
            <main>
                <Container/>
                <BookOrder/>
                <CardsControlled/>
                <CardsUncontrolled/>
                <Timer/>
                <Quotes/>
            </main>
        </>
    )
}

export default App
