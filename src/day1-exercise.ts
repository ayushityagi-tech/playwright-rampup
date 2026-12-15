// Variable Declarations in TypeScript

const appName: string = "SauceDemo";
let maxRetries: number = 2;
const isProduction: boolean = false;
const testUsers: string[] = ["standard_user", "locked_out_user", "problem_user"];

console.log("App:", appName);
console.log("Retries:", maxRetries);
console.log("Production mode:", isProduction);
console.log("Users:", testUsers);

function buildUrl(baseUrl: string, path: string): string {
  return `${baseUrl}${path}`;
}

// Calling the function:
const loginUrl = buildUrl("https://www.saucedemo.com", "/inventory.html");
console.log(loginUrl); // Prints: https://www.saucedemo.com/inventory.html

const isValidUser = (username: string): boolean => {
  return username.length > 0 && username !== "locked_out_user";
};

console.log(isValidUser("standard_user"));   // Prints: true
console.log(isValidUser("locked_out_user")); // Prints: false
// Function to format test header

function formatTestHeader(testName:string, browser:string) : string {
return `${browser} Running test: ${testName}`;
}

const shouldRetryTest = (attemptNumber:number, maxRetries: number) : boolean =>{
return attemptNumber < maxRetries;
}
console.log(formatTestHeader("Login Test", "Chrome")); // Prints: Chrome Running test: Login Test
console.log(shouldRetryTest(1, 2));

// Variable Scopes in TypeScript
const environment: string = "QA"; // File scope (everyone can read this)

function checkEnvironment(): void {
  const secretToken: string = "xyz-123"; // Local scope (trapped inside this function)
  
  if (environment === "QA") {
    let statusMessage: string = "Running on QA server"; // Block scope (trapped inside 'if')
    console.log(statusMessage);
  }
  
 //  console.log(statusMessage); // ERROR! Doesn't exist outside the 'if' block
}
// console.log(secretToken); // ERROR! Doesn't exist outside the function
  checkEnvironment();
