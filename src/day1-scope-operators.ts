const defaultTimeout: number = 3000;

function getExecutionConfig(env: string, customTimeout?: number): string {
const activeTimeout = customTimeout ?? defaultTimeout;
    let isStrictMode : boolean = false; // Block scope variable

if(env === "staging" || env === "prod")
{
    isStrictMode = true; // This will now work correctly
}
    return `Env: ${env} | Timeout: ${activeTimeout} | Strict: ${isStrictMode}`;

}

console.log(getExecutionConfig("dev"));
console.log(getExecutionConfig("staging", 8000));