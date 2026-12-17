// @ts-check
import { defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests', 
  retries: 1, 
  workers: 3, 
  timeout : 40*1000,
  expect : 
  {
    timeout : 5000
  },  
  reporter : 'html', 

  projects : [
    {
      name : 'safari', 
      use: { 
               browserName : 'webkit',
               headless : true ,
               screenshot : 'only-on-failure', 
               trace : 'retain-on-failure',  
               ...devices['iPhone 11'], 
            }
    },   
    {
      name : 'chrome', 
      use : { 
               browserName : 'chromium',
               headless : false ,
               screenshot : 'on',  
               video: 'retain-on-failure', 
               trace : 'retain-on-failure',  
               ignoreHttpsErrors: true, 
               Permissions:['geolocation'], 
            //   viewport: {width:720,height:720},
           //    ...devices['Galaxy Tab S9'] 
            } 
    }     
  ]
    
});

module.exports = config 

