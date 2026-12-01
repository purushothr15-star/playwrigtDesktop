const{test} =  require('@playwright/test');
const {POManager} = require('../pageobjects/POManager');

exports.test = test.extend({
    poManager: async ({page}, use)=>{
        const pomanger = new POManager(page);
        await use(pomanger)
    }
});