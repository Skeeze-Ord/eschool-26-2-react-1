export interface CardData {
    id: number;
    title: string;
    description: string;
    backgroundColor?: string;
}

export const initialCards: CardData[] = [
    {
        id: 1,
        title: 'Солнечный свет',
        description: 'Доходит до Земли за 8 минут 20 секунд.',
        // backgroundColor: '#a2a'
    },
    {
        id: 2,
        title: 'Юпитер',
        description: 'В Юпитере поместилось бы больше 1300 Земель.'
    },
    {
        id: 3,
        title: 'Нейтронная звезда',
        description: 'Чайная ложка ее вещества весит миллиарды тонн.'
    },
    {
        id: 4,
        title: 'Черная дыра',
        description: 'Область пространства, из которой не может вырваться свет.'
    },
    {
        id: 5,
        title: 'Марс',
        description: 'Четвертая планета от Солнца.'
    },
    {
        id: 6,
        title: 'Сатурн',
        description: 'Известен своей системой колец.'
    },
    {
        id: 7,
        title: 'Луна',
        description: 'Естественный спутник Земли.'
    },
    {
        id: 8,
        title: 'Млечный Путь',
        description: 'Галактика, в которой находится Солнечная система.'
    }
];