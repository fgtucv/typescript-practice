// 1
// let age = 50;
// let name = 'Max';
// let toggle = true;
// let empty = null;
// let notInitialize;
// let callback = (a) => { return 100 + a };
let age = 50;
let name = 'Max';
let toggle = true;
let empty = null;
let notInitialize;
let callback = (a) => { return 100 + a; };
// 2
// let anything = -20;
// anything = 'Text';
// anything = {};
let anything = -20;
anything = 'Text';
anything = {};
// 3
// let some:unknown;
// some = 'Text';
// let str: string;
// str = some;
let some;
some = 'Text';
let str;
str = some;
let myGender = 'male';
// 5
// let person = ['Max', 21];
let person = ['Max', 21];
// 6
let strOrNum;
strOrNum = 'Hello World';
strOrNum = 34;
const page1 = {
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
var UserRole;
(function (UserRole) {
    UserRole["admin"] = "admin";
    UserRole["editor"] = "editor";
    UserRole["guest"] = "guest";
})(UserRole || (UserRole = {}));
;
const RoleDescription = {
    [UserRole.admin]: 'User admin',
    [UserRole.editor]: 'User editor',
    [UserRole.guest]: 'User guest',
};
export {};
//# sourceMappingURL=hw-1-%20types.js.map