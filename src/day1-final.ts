function calculateTotalPrice(price: number, quantity: number): number {

const result : number = price * quantity;
    return result;
}

console.log(calculateTotalPrice(10, 5)); // Returns: 50



function getLoginMessage(username: string, isSuccess: boolean): string {


const message :string = isSuccess ? `Welcome, ${username}!` : `Login failed for ${username}.`;
    return message;
}

console.log(getLoginMessage("standard_user", true)); // Returns: "Welcome, standard_user!"
console.log(getLoginMessage("locked_out_user", false)); // Returns: "Login failed for locked_out_user."
// 

function getBrowserName(browser? : string) : string {
const defauktBrowser : string =  browser?? "Chromium";
    return defauktBrowser;
}
console.log(getBrowserName("Firefox")); // Returns: "Firefox"
console.log(getBrowserName()); // Returns: "Chromium"

function canAccessAdminPanel(role: string, isActive: boolean): boolean {
    return role === "admin" && isActive;

}
console.log(canAccessAdminPanel("admin", true)); // Returns: true
console.log(canAccessAdminPanel("user", true)); // Returns: false


function countPassedTests(results: boolean[]): number {
let counter : number = 0;
for(let i=0;i<results.length;i++)
{
    if(results[i])
    {
        counter++;
    }
}
return counter;
}

console.log(countPassedTests([true,false, true, true, false]));