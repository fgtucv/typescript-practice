// 1
// let age = 50;
// let name = 'Max';
// let toggle = true;
// let empty = null;
// let notInitialize;
// let callback = (a) => { return 100 + a };

let age: number = 50;
let name: string = 'Max';
let toggle: boolean = true;
let empty: null = null;
let notInitialize: unknown;
let callback = (a: number) => { return 100 + a };

// 2
// let anything = -20;
// anything = 'Text';
// anything = {};

let anything: any = -20;

anything = 'Text';
anything = {};

// 3
// let some:unknown;
// some = 'Text';
// let str: string;
// str = some;

let some: unknown;
some = 'Text';
let str: unknown;
str = some;

// 4
type Gender = 'male' | 'female';

let myGender: Gender = 'male';

// 5
// let person = ['Max', 21];

let person: [string, number] = ['Max', 21];

// 6
let strOrNum: string | number;
strOrNum = 'Hello World';
strOrNum = 34;

// 7
type Page = {
    title: string,
    likes: number,
    accounts: string[],
    status: 'open' | 'close',
    details?: { createAt: Date, updateAt: Date },
};

const page1: Page = {
    title: 'The awesome page',
    likes: 100,
    accounts: ['Max', 'Anton', 'Nikita'],
    status: 'open',
    details: {
        createAt: new Date('2021-01-01'),
        updateAt: new Date('2021-05-01'),
    },
};

// 8
enum UserRole { admin = 'admin', editor = 'editor', guest = 'guest' };

const RoleDescription: Record<UserRole, string> = {
    [UserRole.admin]: 'User admin',
    [UserRole.editor]: 'User editor',
    [UserRole.guest]: 'User guest',
}