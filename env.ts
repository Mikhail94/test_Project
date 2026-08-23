function requireEnv(name: string): string {
    const value = process.env[name];
    if (!value) throw new Error(`Missing environment variable: ${name}. Check your .env file.`);
    return value;
}

export const ENV = {
    get TEST_USERNAME_PRACTICE() {
        return requireEnv('TEST_USERNAME_PRACTICE');
    },
    get TEST_PASSWORD_PRACTICE() {
        return requireEnv('TEST_PASSWORD_PRACTICE');
    },
    get TEST_USERNAME_SAUCEDEMO() {
        return requireEnv('TEST_USERNAME_SAUCEDEMO');
    },
    get TEST_PASSWORD_SAUCEDEMO() {
        return requireEnv('TEST_PASSWORD_SAUCEDEMO');
    },
    get TEST_USERNAME_BOOKER() {
        return requireEnv('TEST_USERNAME_BOOKER');
    },
    get TEST_PASSWORD_BOOKER() {
        return requireEnv('TEST_PASSWORD_BOOKER');
    },
    get TEST_USERNAME_BOOKINGONLINE_ADMIN() {
        return requireEnv('TEST_USERNAME_BOOKINGONLINE_ADMIN');
    },
    get TEST_PASSWORD_BOOKINGONLINE_ADMIN() {
        return requireEnv('TEST_PASSWORD_BOOKINGONLINE_ADMIN');
    },
};
