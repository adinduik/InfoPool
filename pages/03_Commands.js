
const { By, until, Key } = require("selenium-webdriver");
const { Select } = require('selenium-webdriver');
const {allure} = require("allure-mocha/runtime");
const { expect } = require("chai");
const fs = require("fs").promises;
const Locators = require("./02_Locators");
const data = require("./01_Data")



class Commands {

    constructor(driver, timeout = 30000) {
        this.driver = driver;
        this.timeout = timeout;

    }


    async pageLaunch() {
        await this.driver.get(data.baseURL)
        const headerTitle = await this.driver.wait(until.elementLocated(Locators.headerLocator), this.timeout)
        const headerText = await headerTitle.getText();
        expect(headerText).to.equal("Log in to your account")

    }


    async login() {

        await this.driver.findElement(Locators.usernameLocator).sendKeys(data.username)
        await this.driver.findElement(Locators.passwordLocator).sendKeys(data.password)
        await this.driver.findElement(Locators.loginButtonLocator).click()
        await this.driver.wait(async () => {
            const header = await this.driver.wait(until.elementLocated(
                Locators.headerLocator))
            
            const headerText = await header.getText()

            return headerText === "Enter your token"

        }, this.timeout)

        const token = data.token
        const input = await this.driver.findElements(Locators.tokenValueLocator)
        for (let i = 0; i < token.length; i++) {
            await input[i].sendKeys(token[i])
        }
        await this.driver.findElement(Locators.loginButtonLocator).click()
        const sideBarHeaderTitle = await this.driver.wait(
            until.elementLocated(Locators.sideNavHeaderLocator))
        const sideBarHeaderText = await sideBarHeaderTitle.getText();
        expect(sideBarHeaderText).to.equal("INFOPOOL")
        const pageHeaderTitle = await this.driver.wait(
            until.elementLocated(Locators.pageHeaderLocator))
        const pageHeaderText = await pageHeaderTitle.getText();
        expect(pageHeaderText).to.include("Welcome, ")
    }


}


module.exports = Commands;


