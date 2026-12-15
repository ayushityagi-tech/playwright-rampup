import { test as base } from '@playwright/test';

// 1. Add two tiny helpers: `plate` (test-scoped) and `oven` (worker-scoped)
const test = base.extend<{ plate: string }, { oven: string }>({
  
  // WORKER-SCOPED: Runs ONCE when the worker starts
  oven: [async ({}, use) => {
    console.log('1. [WORKER] Turning oven ON (runs ONCE)');
    await use('Hot Oven'); // Hands 'Hot Oven' to the tests
    console.log('4. [WORKER] Turning oven OFF (runs ONCE at the end)');
  }, { scope: 'worker' }],

  // TEST-SCOPED: Runs BEFORE and AFTER EVERY test
  plate: async ({}, use) => {
    console.log('  2. [TEST] Grabbing a clean plate');
    await use('Clean Plate'); // Hands 'Clean Plate' to the test
    console.log('  3. [TEST] Washing the plate');
  },
});

// 2. Now run 2 tiny tests!
test('Bake Pizza', async ({ oven, plate }) => {
  console.log(`     --> Baking Pizza using ${oven} and ${plate}`);
});

test('Bake Cake', async ({ oven, plate }) => {
  console.log(`     --> Baking Cake using ${oven} and ${plate}`);
});