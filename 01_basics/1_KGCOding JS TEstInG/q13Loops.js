// Count from 1 to 5
for (let i = 1; i <= 5; i++) {
  console.log(`Task #${i} loaded`);
}

//for...of
const tasks = ["Setup MongoDB", "Build Auth API", "Design Dashboard"];

for (const task of tasks) {
  console.log(`Pending: ${task}`);
}

//while
let retryAttempts = 0;
let isConnected = false;

while (!isConnected && retryAttempts < 3) {
  retryAttempts++;
  console.log(`Attempting database connection (${retryAttempts}/3)...`);
  
  if (retryAttempts === 2) {
    isConnected = true; // Simulate successful connection on try #2
  }
}