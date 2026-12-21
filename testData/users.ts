import { ENV } from '../env';

export const USERS_PRACTICE = {
    get valid() {
        return { username: ENV.TEST_USERNAME_PRACTICE, password: ENV.TEST_PASSWORD_PRACTICE };
    },
    get invalidUsername() {
        return { username: 'wronguser', password: ENV.TEST_PASSWORD_PRACTICE };
    },
    get invalidPassword() {
        return { username: ENV.TEST_USERNAME_PRACTICE, password: 'wrongpassword' };
    },
    get emptyUsername() {
        return { username: '', password: ENV.TEST_PASSWORD_PRACTICE };
    },
    get emptyPassword() {
        return { username: ENV.TEST_USERNAME_PRACTICE, password: '' };
    },
};

export const USER_SAUCEDEMO = {
    get valid() {
        return { username: ENV.TEST_USERNAME_SAUCEDEMO, password: ENV.TEST_PASSWORD_SAUCEDEMO };
    },
    get lockedOut() {
        return { username: 'locked_out_user', password: ENV.TEST_PASSWORD_SAUCEDEMO };
    }
};

export const USER_BOOKER = {
    get valid() {
        return { username: ENV.TEST_USERNAME_BOOKER, password: ENV.TEST_PASSWORD_BOOKER };
    }
};

export const USER_BOOKINGONLINE_ADMIN = {
    get valid() {
        return { username: ENV.TEST_USERNAME_BOOKINGONLINE_ADMIN, password: ENV.TEST_PASSWORD_BOOKINGONLINE_ADMIN };
    }
};