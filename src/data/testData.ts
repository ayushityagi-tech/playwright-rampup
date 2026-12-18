export interface UserCredentials {
  username: string;
  password: string;
}

export const USERS: Record<string, UserCredentials> = {
  standard: {
    username: process.env.APP_USER || 'standard_user',
    password: process.env.APP_PASS || 'secret_sauce',
  },
  lockedOut: {
    username: 'locked_out_user',
    password: process.env.APP_PASS || 'secret_sauce',
  },
};

export const PRODUCTS = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltTShirt: 'Sauce Labs Bolt T-Shirt',
};

export const ERROR_MESSAGES = {
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  invalidLogin: 'Username and password do not match any user in this service',
};