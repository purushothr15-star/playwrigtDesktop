
const globalProp = require('../globalProps.json')
class LoginPage {
    constructor(page) {
        this.page = page;
        this.userIDinputBox = page.getByPlaceholder('email@example.com');
        this.pwdInputBox = page.getByPlaceholder('enter your passsword');
        this.loginButton = page.locator('#login');
    }

    async login(userId, pwd) {
        await this.page.goto(globalProp.url);
        await this.userIDinputBox.fill(globalProp.userID);
        await this.pwdInputBox.fill(globalProp.passowrd);
        await this.loginButton.click();
        const automationLabel = await this.page.getByText('Automation Practice');
        await automationLabel.waitFor({timeout: 3000});
    }
}

module.exports = {LoginPage}