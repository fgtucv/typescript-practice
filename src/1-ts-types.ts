//  скалярні типи
let num: number = 1;
let user: string = 'Ivan';
let isModalOpen: boolean = true;
let basket: null = null;

const noTypeNum = 2; // через const типізувати не обовязково бо відбувається неявна типізація


// складні типи 
// const friend: object = {
//     name: 'Mykola',
//     age: 12,
// };

// const friend: { name: string, age: number } = {
//     name: 'Mykola',
//     age: 12,
// };

type Friend = {
    name: string,
    age: number,
}

const friend: Friend = {
    name: 'Mykola',
    age: 12,
};

// const friends: Array<string> = ['Ivan', 'Sasha'];
// const friends: string[] = ['Ivan', 'Sasha'];
// const friends: object[] = [{ name: 'Ivan' }, { name: 'Sasha' }];
// const friends: { name: string }[] = [{ name: 'Ivan' }, { name: 'Sasha' }];

type User = { name: string }

const friends: User[] = [{ name: 'Ivan' }, { name: 'Sasha' }];

// багато вимірні масиви

const matrix: number[][] = [
    [ 1, 4, 8 ],
    [ 7, 0, 2 ]
];

// console.log(matrix[1][1])