require('dotenv').config();



class Data {

baseURL = process.env.BASE_URL    
username = process.env.USERNAME
password = process.env.PASSWORD
token = process.env.TOKEN_VALUE
test_accountNumber = process.env.ACCOUNT_NUMBER1
integratedSystems = process.env.INTEGRATED_SYSTEMS.split(",")
accountQueryType = process.env.QUERY_TYPE.split(",")
tranDate = process.env.TRAN_DATE.split(",")
startDate = "2025-10-01"
endDate = "2026-04-28"
customerName = process.env.CUSTOMER_NAME

}


module.exports = new Data();













