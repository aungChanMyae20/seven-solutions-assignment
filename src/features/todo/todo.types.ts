export type ItemType = 'Fruit' | 'Vegetable';

export interface TodoItem {
    id: string;
    type: ItemType;
    name: string;
}