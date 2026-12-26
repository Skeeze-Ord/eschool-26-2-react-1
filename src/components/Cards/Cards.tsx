import CardsControlled from './CardsControlled/CardsControlled.tsx'
import CardsUncontrolled from './CardsUncontrolled/CardsUncontrolled.tsx'

function Cards() {
    return (
        <section>
            <CardsControlled/>
            <CardsUncontrolled/>
        </section>
    )
}

export default Cards;