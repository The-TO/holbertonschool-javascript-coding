export interface MajorCredits {
  credit: number;
  brand: 'MajorCredits';
}

export interface MinorCredits {
  credit: number;
  brand: 'MinorCredits';
}

export function sumMajorCredits(subject1: MajorCredits, subject2: MajorCredits): MajorCredits {
  return {
    credit: subject1.credit + subject2.credit,
    brand: 'MajorCredits',
  };
}

export function sumMinorCredits(subject1: MinorCredits, subject2: MinorCredits): MinorCredits {
  return {
    credit: subject1.credit + subject2.credit,
    brand: 'MinorCredits',
  };
}

const major1: MajorCredits = { credit: 3, brand: 'MajorCredits' };
const major2: MajorCredits = { credit: 5, brand: 'MajorCredits' };
const minor1: MinorCredits = { credit: 1, brand: 'MinorCredits' };
const minor2: MinorCredits = { credit: 2, brand: 'MinorCredits' };

console.log(sumMajorCredits(major1, major2));
console.log(sumMinorCredits(minor1, minor2));