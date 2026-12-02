import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useTodo } from "../../features/todo/todo.hooks";
import type { TodoItem } from "../../features/todo/todo.types";

const item: TodoItem = { id: "apple", type: "Fruit", name: "Apple" };

describe("useTodo", () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it("clears pending auto-return timers when unmounted", () => {
        vi.useFakeTimers();
        const { result, unmount } = renderHook(() => useTodo([item]));

        act(() => result.current.moveToColumn(item));
        expect(vi.getTimerCount()).toBe(1);

        unmount();

        expect(vi.getTimerCount()).toBe(0);
    });
});
