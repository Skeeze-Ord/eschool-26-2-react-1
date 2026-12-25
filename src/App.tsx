import Header from "./components/Header/Header.tsx";
import Container from "./components/Container/Container.tsx";
import BookOrder from "./components/BookOrder/BookOrder.tsx";
import CardsControlled from './components/CardsControlled/CardsControlled.tsx'
import CardsUncontrolled from './components/CardsUncontrolled/CardsUncontrolled.tsx'

function App() {

    return (
        <>
            <Header/>
            <Container/>
            <BookOrder/>
            <CardsControlled/>
            <CardsUncontrolled/>
        </>
    )
}

export default App
