import { afterEach, describe, it, expect, vi } from 'vitest';
import { fetchUsers } from '../../features/users/users.api';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('fetchUsers', () => {
  it('returns users on success', async () => {
    const mockResponse = {
      users: [{
        firstName: 'John',
        lastName: 'Doe',
        age: 30,
        gender: 'male',
        hair: { color: 'Black' },
        address: { postalCode: '111' },
        company: { department: 'IT' },
      }],
    };

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify(mockResponse), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      ),
    );

    const data = await fetchUsers();

    expect(data).toEqual(mockResponse.users);
  });

  it('throws error on failure', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response(null, { status: 500 })),
    );

    await expect(fetchUsers()).rejects.toThrow();
  });

  it('rejects malformed user data', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ users: [{ firstName: 'John' }] }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      ),
    );

    await expect(fetchUsers()).rejects.toThrow('Users API returned an invalid response.');
  });
});