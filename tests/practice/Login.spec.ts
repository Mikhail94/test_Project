import { testMyFixtures as test } from '../../fixtures/fixtures';
import { LoginPageMessagesPractice } from '../../pageObjects/LoginPage';
import { USERS_PRACTICE } from '../../testData/users';

const invalidCredsParameters = [
    {
        testName: 'wrong name',
        testCreds: USERS_PRACTICE.invalidUsername,
        errorMessage: LoginPageMessagesPractice.INVALID_USERNAME,
    },
    {
        testName: 'wrong password',
        testCreds: USERS_PRACTICE.invalidPassword,
        errorMessage: LoginPageMessagesPractice.INVALID_PASSWORD,
    },
    {
        testName: 'empty user name',
        testCreds: USERS_PRACTICE.emptyUsername,
        errorMessage: LoginPageMessagesPractice.INVALID_USERNAME,
    },
];

test.describe('log in practice', () => {
    test('should login successfully with valid credentials', async ({ loginPagePractice }) => {
        await loginPagePractice.login(USERS_PRACTICE.valid);
        await loginPagePractice.expectLoginSuccess(LoginPageMessagesPractice.SUCCESS);
    });

    test('should log out', async ({ loggedInPagePractice }) => {
        await loggedInPagePractice.logout();
        await loggedInPagePractice.expectLoggedOut();
    });

    for (const { testName, testCreds, errorMessage } of invalidCredsParameters) {
        test(`should show error with ${testName}`, async ({ loginPagePractice }) => {
            await loginPagePractice.login(testCreds);
            await loginPagePractice.expectLoginError(errorMessage);
        });
    }
});

///////////////////////// the another type to write the sute and case ////////////////////

// import { test } from '@playwright/test';
// // import { test } from '../fixtures/fixtures';
// import { LoginPage, LoginPageMessages } from '../pageObjects/LoginPage';

// test.describe('log in', () => {
//     let loginPage: LoginPage
//     test.beforeEach(async ({page}) => {
//         loginPage = new LoginPage(page);
//         await loginPage.open();
//     })

//     test('should login successfully with valid credentials', async () => {
//         await loginPage.login('student', 'Password123');    
//         await loginPage.expectLoginSuccess(LoginPageMessages.SUCCESS);
//     }) 

//     test('should show error with invalid username', async () => {
//         await loginPage.login('wronguser', 'Password123');
//         await loginPage.expectLoginError(LoginPageMessages.INVALID_USERNAME);        
//     })

//     test('should show error with invalid password', async () => {
//         await loginPage.login('student', 'wrongpassword');
//         await loginPage.expectLoginError(LoginPageMessages.INVALID_PASSWORD);
//     })
// })