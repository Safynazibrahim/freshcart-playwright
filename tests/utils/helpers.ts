// Small helper functions used by many tests.

export const API_URL = 'https://ecommerce.routemisr.com/api/v1';

// Every run needs a NEW email, because the API refuses an email that already exists.
export function uniqueEmail(): string {
  return `safy${Date.now()}${Math.floor(Math.random() * 1000)}@test.com`;
}

// Valid data that follows the form rules in the FreshCart code:
//  - password: letters / numbers / _ / @ and at least 6 characters
//  - phone: Egyptian number (01[0,1,2,5] + 8 digits)
export function newUser() {
  return {
    name: 'Safynaz Test',
    email: uniqueEmail(),
    password: 'Test@123',
    phone: '01012345678',
  };
}