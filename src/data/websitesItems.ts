export interface WebsiteItem {
    id: number;
    html: string;
}

export const websitesItems: WebsiteItem[] = [
    {
        id: 1,
        html: '<a target="_blank" href="https://www.google.com">Google</a>',
    },
    {
        id: 2,
        html: '<a target="_blank" href="https://www.yandex.ru">Yandex</a>',
    },
    {
        id: 3,
        html: '<a target="_blank" href="https://www.youtube.com">Youtube</a>',
    },
    {
        id: 4,
        html: '<a target="_blank" href="https://www.twitter.com">Twitter</a>',
    }
];
