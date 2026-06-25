
const { By } = require("selenium-webdriver");

class Locators {

    headerLocator = By.css("h2")
    usernameLocator = By.css("input[placeholder='Enter your username']")
    passwordLocator = By.css("input[type='password']")
    loginButtonLocator = By.css("button[type='submit']")
    tokenValueLocator = By.css(".input")
    sideNavHeaderLocator = By.css("div[class='side-nav'] h2")
    pageHeaderLocator = By.css(".dashboard-body h2:nth-child(3)")
    searchQueryLocator = By.css("div.search-query_field input")
    integratedSystemsDropdownLocator = By.css("div select[name='st']")
    queryTypeLocator = By.css("div[id='querytype'] select[name='qtype']")
    tranDateLocator = By.css("div.search-query_cont select[name='sf']")
    startDateLocator = By.css("div[class='date-query_field big-label'] input[placeholder='Start Date']")
    endDateLocator = By.css("div[class='date-query_field big-label'] input[placeholder='End Date']")
    searchButtonLocator = By.css("form[action='/AccountRequestDetails'] div.search-bottom button[type='submit']")
    customerNameLocator = By.css("div#info-pod-content div:nth-child(1) p")


}


module.exports = new Locators();
