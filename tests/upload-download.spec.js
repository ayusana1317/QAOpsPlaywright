const ExcelJs = require('exceljs'); 
const {test, expect} = require('@playwright/test'); 

async function writeExcelTest(searchText, replaceText, change, filePath) 
{
    const workbook = new ExcelJs.Workbook(); 
    await workbook.xlsx.readFile(filePath); 
    const worksheet = workbook.getWorksheet('Sheet1'); 

    const output = await readExcel(worksheet, searchText); 
    
    const cell = worksheet.getCell(output.row, output.column+change.colChange); 
    cell.value = replaceText; 
    await workbook.xlsx.writeFile(filePath); 
} 

// This does no async work, so don't mark it async 
function readExcel(worksheet, searchText)
{
    let output = {row:-1, column:-1}; 
    worksheet.eachRow((row, rowNumber) => 
     {
        row.eachCell( (cell, columnNumber) => 
         {
            if(cell.value === searchText)
            {
                output.row = rowNumber; 
                output.column = columnNumber; 
            }
          })
    })
    return output; 

}

test("upload download excel validation", async ({page}) => 
{    
     const searchText = "Kivi"; 
     const updateValue = "150"; 

     await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html"); 
     await expect(page.locator(".table-wrapper .rdt_TableRow").first()).toBeVisible(); 

     const download = page.waitForEvent('download'); 
     await page.getByRole('button', {name : 'Download'}).click(); 
     const dl = await download;  
  // const filePath = "C:/Users/upayadav/Downloads/download.xlsx"; 
  // OR 
     const filePath = await dl.path(); 

     await writeExcelTest(searchText,updateValue,{rowChange:0, colChange:2}, filePath); 
     
     await page.locator("#fileinput").setInputFiles(filePath); 

     const desiredRow = await page.locator(".table-wrapper .rdt_TableRow").filter({hasText : searchText}); 
     await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue); 

}); 