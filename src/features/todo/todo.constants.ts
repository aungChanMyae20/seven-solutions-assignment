import type { TodoItem } from "./todo.types";

export const initialData: TodoItem[] = [
    { id: crypto.randomUUID(), type: 'Fruit', name: 'Apple' },
    { id: crypto.randomUUID(), type: 'Vegetable', name: 'Broccoli' },
    { id: crypto.randomUUID(), type: 'Vegetable', name: 'Mushroom' },
    { id: crypto.randomUUID(), type: 'Fruit', name: 'Banana' },
    { id: crypto.randomUUID(), type: 'Vegetable', name: 'Tomato' },
    { id: crypto.randomUUID(), type: 'Fruit', name: 'Orange' },
    { id: crypto.randomUUID(), type: 'Fruit', name: 'Mango' },
    { id: crypto.randomUUID(), type: 'Fruit', name: 'Pineapple' },
    { id: crypto.randomUUID(), type: 'Vegetable', name: 'Cucumber' },
    { id: crypto.randomUUID(), type: 'Fruit', name: 'Watermelon' },
    { id: crypto.randomUUID(), type: 'Vegetable', name: 'Carrot' },
]