import type { User, Department } from "./users.types";

export const groupByDepartment = (
    users: User[]
): Record<string, Department> => {
    const result: Record<string, Department> = {};
    const ageRanges = new Map<string, { min: number; max: number }>();

    for (const user of users) {
        const dept = user.company.department;

        if (!result[dept]) {
            result[dept] = {
                male: 0,
                female: 0,
                ageRange: '',
                hair: {},
                addressUser: {}
            };
        }

        const group = result[dept];

        if (user.gender === 'male') group.male++;
        else group.female++;

        const color = user.hair.color;
        group.hair[color] = (group.hair[color] || 0) + 1;

        const key = `${user.firstName} ${user.lastName}`;
        group.addressUser[key] = user.address.postalCode;

        const ageRange = ageRanges.get(dept);
        if (ageRange) {
            ageRange.min = Math.min(ageRange.min, user.age);
            ageRange.max = Math.max(ageRange.max, user.age);
        } else {
            ageRanges.set(dept, { min: user.age, max: user.age });
        }
    }

    for (const [dept, { min, max }] of ageRanges) {
        result[dept].ageRange = `${min}-${max}`;
    }

    return result;
}