import {test} from 'node:test';import assert from 'node:assert/strict';import {validateStudent,calculateMarks,validateRegistration} from '../src/validation.js';
test('valid student',()=>assert.deepEqual(validateStudent({studentName:'Asha',department:'CSE',email:'a@example.com',marks:88}),{}));
test('invalid fields',()=>assert.equal(Object.keys(validateStudent({studentName:' ',department:'',email:'bad',marks:101})).length,4));
test('marks calculator',()=>assert.deepEqual(calculateMarks([40,60,80]),{total:180,average:60,result:'Pass'}));
test('failing marks',()=>assert.equal(calculateMarks([39,100]).result,'Fail'));
test('invalid score',()=>assert.throws(()=>calculateMarks(['',80])));
test('registration roll',()=>assert.ok(validateRegistration({studentName:'A',rollNumber:'?',department:'CSE',email:'a@example.com',gender:'Other'}).rollNumber));
