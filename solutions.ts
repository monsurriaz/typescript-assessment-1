const multiplyValue = (value: number, multiplier?: number): number => {
  if (multiplier === undefined) {
    return value * 2;
  }
  return value * multiplier;
};

const processInput = (
  value: string | number | boolean,
): string | number | undefined => {
  if (typeof value === "string") {
    return value.trim().toLowerCase();
  }

  if (typeof value === "number") {
    return value * 10;
  }

  if (typeof value === "boolean") {
    if (value === true) {
      return "Active";
    }
    return "Inactive";
  }

  return;
};

const formatCoordinate = (
  myTuple: readonly [number, number, string]
): string => {
  return `Location: ${myTuple[2]} (${myTuple[0]}, ${myTuple[1]})`;
};

const concatenateArrays = <T>(...arrays: T[][]): T[] => {
  const arr: T[] = [];
  for (let i: number = 0; i < arrays.length; i++) {
    for (let j: number = 0; j < arrays[i].length; j++) {
      arr.push(arrays[i][j]);
    }
  }
  return arr;
};

interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}

const getPopularCourses = (
  courses: Course[],
  minStudents: number,
): Course[] => {
  return courses.filter(
    (course) => course.isPublished === true && course.students >= minStudents,
  );
};

const pluckValues = <T, K extends keyof T>(items: T[], key: K): T[K][] => {
  const values: T[K][] = [];

  for (let i = 0; i < items.length; i++) {
    values.push(items[i][key]);
  }

  return values;
};

class Employee {
  constructor(
    protected name: string,
    private baseSalary: number,
  ) {}

  getDetails(): string {
    return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
  }
}

class Manager extends Employee {
  constructor(
    name: string,
    baseSalary: number,
    private department: string,
  ) {
    super(name, baseSalary);
  }

  getRoleInfo(): string {
    return `Manager of ${this.department}: ${this.name}`;
  }
}

const validateAgeAsync = async (age: number): Promise<string> => {
  return new Promise<string>((resolve, reject) => {
    setTimeout(() => {
      if (age < 18) {
        reject(new Error("Access Denied: Must be 18 or older"));
        return;
      }
      resolve("Access Granted");
    }, 1000);
  });
};
