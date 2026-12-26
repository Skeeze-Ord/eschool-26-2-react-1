import Header from "./components/Header/Header.tsx";
import Container from "./components/Container/Container.tsx";
import BookOrder from "./components/BookOrder/BookOrder.tsx";
import CardsControlled from './components/CardsControlled/CardsControlled.tsx'
import CardsUncontrolled from './components/CardsUncontrolled/CardsUncontrolled.tsx'
import Timer from './components/Timer/Timer.tsx'
import Quotes from './components/Quotes/Quotes.tsx'

function App() {

    return (
        <>
            <Header/>
            <Container/>
            <BookOrder/>
            <CardsControlled/>
            <CardsUncontrolled/>
            <Timer/>
            <Quotes/>
        </>
    )
}

export default App
