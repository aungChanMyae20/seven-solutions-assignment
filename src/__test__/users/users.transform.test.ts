import { describe, it, expect } from 'vitest';
import { groupByDepartment } from '../../features/users/users.transform';

const mockUsers = [
  {
    firstName: 'John',
    lastName: 'Doe',
    age: 30,
    gender: 'male',
    hair: { color: 'Black' },
    address: { postalCode: '111' },
    company: { department: 'IT' },
  },
  {
    firstName: 'Jane',
    lastName: 'Smith',
    age: 25,
    gender: 'female',
    hair: { color: 'Blond' },
    address: { postalCode: '222' },
    company: { department: 'IT' },
  },
  {
    firstName: 'Bob',
    lastName: 'Lee',
    age: 40,
    gender: 'male',
    hair: { color: 'Black' },
    address: { postalCode: '333' },
    company: { department: 'HR' },
  },
];

describe('groupByDepartment', () => {
  it('groups users by department', () => {
    const result = groupByDepartment(mockUsers as any);

    expect(result.IT).toBeDefined();
    expect(result.HR).toBeDefined();
  });

  it('counts gender correctly', () => {
    const result = groupByDepartment(mockUsers as any);

    expect(result.IT.male).toBe(1);
    expect(result.IT.female).toBe(1);
  });

  it('aggregates hair colors', () => {
    const result = groupByDepartment(mockUsers as any);

    expect(result.IT.hair.Black).toBe(1);
    expect(result.IT.hair.Blond).toBe(1);
  });

  it('creates address mapping', () => {
    const result = groupByDepartment(mockUsers as any);

    expect(result.IT.addressUser['JohnDoe']).toBe('111');
  });

  it('calculates age range correctly', () => {
    const result = groupByDepartment(mockUsers as any);

    expect(result.IT.ageRange).toBe('25-30');
    expect(result.HR.ageRange).toBe('40-40');
  });

  it('handles empty input', () => {
    const result = groupByDepartment([]);

    expect(result).toEqual({});
  });
});