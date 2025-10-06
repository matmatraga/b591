// Rules of unit testing:
	// 1. Don’t write production code unless it is to make a failing test pass.
	// 2. Don’t write a unit test that tests multiple conditions.
	// 3. Don’t write more production code than is necessary to pass a failing unit test.


const {factorial} = require('../src/util.js');

// Imports the expect and assert function from Chai for use in tests.
const {expect, assert} = require('chai');

// Test suites are collection of test cases that should be executed together.
	// describe keyword to group tests together.

describe('test_fun_factorials', ()=>{

	// it('test_name', ()=>{})
		// 1st parameter: explains what the test should do
		// 2nd parameter: callback function that contains the actual test.

	// expect and assert are assertion libraries used to define conditions for the test to pass. If an assertion fails, the test is considered failed.

	it('test_fun_factorial_5!_is_120', () => {
		const product = factorial(5);
		expect(product, 'Factorial of 5 should be equal to 120.').to.equal(120);
	});

	it('test_fun_factorial_1!_is_1', ()=>{
		const product = factorial(1);
		assert.equal(product, 1, 'Factorial of 1 should be equal to 1.');
	})
})