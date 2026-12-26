import CardsControlled from './CardsControlled/CardsControlled.tsx'
import CardsUncontrolled from './CardsUncontrolled/CardsUncontrolled.tsx'

function Cards() {
    return (
        <div>
            <CardsControlled/>
            <CardsUncontrolled/>
        </div>
    )
}

export default Cards;