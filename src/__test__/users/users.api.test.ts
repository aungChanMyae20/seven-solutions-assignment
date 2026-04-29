import { describe, it, expect, vi } from 'vitest';
import { fetchUsers } from '../../features/users/users.api';

describe('fetchUsers', () => {
  it('returns users on success', async () => {
    const mockResponse = {
      users: [{ firstName: 'John' }],
    };

    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      })
    ) as any;

    const data = await fetchUsers();

    expect(data).toEqual(mockResponse.users);
  });

  it('throws error on failure', async () => {
    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        ok: false,
      })
    ) as any;

    await expect(fetchUsers()).rejects.toThrow();
  });
});