const { Builder, By, Key, until } = require("selenium-webdriver");
const { Select } = require('selenium-webdriver');
const {allure} = require("allure-mocha/runtime");
const { expect } = require("chai");
const Locators = require("../pages/02_Locators");
const Commands = require("../pages/03_Commands");
const data = require("../pages/01_Data");


let driver, commands;

describe("Login Suite", function () {

    this.timeout(60000);

    before(async function () {

        driver = await new Builder()
            .forBrowser("MicrosoftEdge")
            .build();
        await driver.manage().window().maximize();

        commands = new Commands(driver)

    })


    after(async function () {
    
        if (driver) {
           await driver.quit();
    
        }
    
    })


    it("Page Launch", async () => {

        await commands.pageLaunch()
    })


    it("Login", async () => {
        await commands.pageLaunch()
        await driver.findElement(Locators.usernameLocator).sendKeys(data.username)
        await driver.findElement(Locators.passwordLocator).sendKeys(data.password)
        await driver.findElement(Locators.loginButtonLocator).click()
        await driver.wait(async () => {
            const headerText = await driver.findElement(
                Locators.headerLocator
            ).getText()

            return headerText === "Enter your token"

        })

        const token = data.token
        const input = await driver.findElements(Locators.tokenValueLocator)
        for (let i = 0; i < token.length; i++) {
            await input[i].sendKeys(token[i])
        }
        await driver.findElement(Locators.loginButtonLocator).click()
        const sideBarHeaderTitle = await driver.wait(
            until.elementLocated(Locators.sideNavHeaderLocator))
        const sideBarHeaderText = await sideBarHeaderTitle.getText();
        expect(sideBarHeaderText).to.equal("INFOPOOL")
        const pageHeaderTitle = await driver.wait(
            until.elementLocated(Locators.pageHeaderLocator))
        const pageHeaderText = await pageHeaderTitle.getText();
        expect(pageHeaderText).to.include("Welcome, ")
    })


    it.only("Search", async () => {
        await commands.pageLaunch()
        await commands.login()
        const searchElement = await driver.wait(
            until.elementLocated(Locators.searchQueryLocator))

        await searchElement.sendKeys(data.test_accountNumber)

        const dropdownElement = await driver.wait(until.elementLocated(
            Locators.integratedSystemsDropdownLocator))

        await driver.wait(
            until.elementIsVisible(dropdownElement)
        )
        const select = new Select(dropdownElement)

        await select.selectByValue(data.integratedSystems[3])

        const queryDropdownElement = await driver.wait(until.elementLocated(
            Locators.queryTypeLocator))

        await driver.wait(
            until.elementIsVisible(queryDropdownElement)
        )

        const newSelect = new Select(queryDropdownElement)

        await newSelect.selectByValue(data.accountQueryType[0])

        const tranDateDropdownElement = await driver.wait(until.elementLocated(
            Locators.tranDateLocator))

        await driver.wait(
            until.elementIsVisible(tranDateDropdownElement)
        )

        const nuSelect = new Select(tranDateDropdownElement)

        await nuSelect.selectByValue(data.tranDate[0])

        const startdate = await driver.wait(
            until.elementLocated(Locators.startDateLocator)
        )

        await driver.wait(
            until.elementIsVisible(startdate)
        )

        await driver.executeScript(
            "arguments[0].value = arguments[1]",
            startdate,
            data.startDate
        )

        const enddate = await driver.wait(
            until.elementLocated(Locators.endDateLocator)
        )

        await driver.wait(
            until.elementIsVisible(enddate)
        )

        await driver.executeScript(
            "arguments[0].value = arguments[1]",
            enddate,
            data.endDate
        )

        await driver.findElement(Locators.searchButtonLocator).click()

        const custNameElement = await driver.wait(until.elementLocated(
            Locators.customerNameLocator))

        const customerName = await custNameElement.getText()

        expect(customerName).to.equal(data.customerName)



    })



})
















