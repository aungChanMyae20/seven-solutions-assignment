import type { User, Department } from "./users.types";

export const groupByDepartment = (
    users: User[]
): Record<string, Department> => {
    const result: Record<string, Department> = {};
    const ageMap: Record<string, number[]> = {};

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
            ageMap[dept] = [];
        }

        const group = result[dept];

        if (user.gender === 'male') group.male++;
        else group.female++;

        const color = user.hair.color;
        group.hair[color] = (group.hair[color] || 0) + 1;

        const key = `${user.firstName}${user.lastName}`;
        group.addressUser[key] = user.address.postalCode;

        ageMap[dept].push(user.age);
    }

    for (const dept in result) {
        const ages = ageMap[dept];
        const min = Math.min(...ages);
        const max = Math.max(...ages);

        result[dept].ageRange = `${min}-${max}`;
    }

    return result;
}