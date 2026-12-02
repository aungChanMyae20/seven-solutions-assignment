import { useEffect, useState, useRef } from "react";
import type { TodoItem } from "./todo.types";

export const useTodo = (initial: TodoItem[]) => {
    const [main, setMain] = useState<TodoItem[]>(initial);
    const [fruits, setFruits] = useState<TodoItem[]>([]);
    const [vegetables, setVegetables] = useState<TodoItem[]>([]);
    const timer = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

    useEffect(() => () => {
        Object.values(timer.current).forEach(clearTimeout);
        timer.current = {};
    }, []);

    const moveToColumn = (item: TodoItem) => {
        setMain(prev => prev.filter(i => i.id !== item.id));

        if (item.type === 'Fruit') {
            setFruits(prev => [...prev, item]);
        } else {
            setVegetables(prev => [...prev, item]);
        }

        timer.current[item.id] = setTimeout(() => {
            moveBackToMain(item);
        }, 5000);
    };

    const moveBackToMain = (item: TodoItem) => {

        clearTimeout(timer.current[item.id]);
        
        if (item.type === 'Fruit') {
            setFruits(prev => prev.filter(i => i.id !== item.id));
        } else {
            setVegetables(prev => prev.filter(i => i.id !== item.id));
        }
        setMain(prev => [...prev, item]);

        delete timer.current[item.id];
    };

    return {
        main,
        fruits,
        vegetables,
        moveToColumn,
        moveBackToMain
    };
};