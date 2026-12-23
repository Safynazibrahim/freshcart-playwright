// Test data for the data-driven login tests.
// Each object is ONE test case: what we type + the message we expect to see.

export const invalidLoginCases = [
  { title: 'empty email',           email: '',                password: 'Test@123', error: 'Email is required' },
  { title: 'email without @',       email: 'safynaz.com',     password: 'Test@123', error: 'Email format is InValid' },
  { title: 'empty password',        email: 'a@test.com',      password: '',         error: 'Password is required' },
  { title: 'password too short',    email: 'a@test.com',      password: '123',      error: 'Password must be at least 6 chars' },
];

export const invalidRegisterCases = [
  { title: 'empty name',            field: 'name',       value: '',              error: 'Name is required' },
  { title: 'invalid email',         field: 'email',      value: 'abc',           error: 'Email format is InValid' },
  { title: 'short password',        field: 'password',   value: '12',            error: 'Password must be at least 6 chars' },
  { title: 'non Egyptian phone',    field: 'phone',      value: '0551234567',    error: 'Accept only Egyptian phones' },
];