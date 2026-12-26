import Header from "./components/Header/Header.tsx";
import Container from "./components/Container/Container.tsx";
import BookOrder from "./components/BookOrder/BookOrder.tsx";
import Timer from './components/Timer/Timer.tsx'
import Quotes from './components/Quotes/Quotes.tsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import Cards from './components/Cards/Cards.tsx'
import NotFound from './components/NotFound.tsx'

function App() {
    return (
        <>
            <BrowserRouter>
                <Header/>

                <main>
                    <Routes>
                        <Route path="/" element={ <Container/> }/>
                        <Route path="/books" element={ <BookOrder/> }/>
                        <Route path="/cards" element={ <Cards/> }/>
                        <Route path="/timer" element={ <Timer/> }/>
                        <Route path="/quotes" element={ <Quotes/> }/>
                        <Route path="*" element={ <NotFound/> }/>
                    </Routes>
                </main>
            </BrowserRouter>
        </>
    )
}

export default App
