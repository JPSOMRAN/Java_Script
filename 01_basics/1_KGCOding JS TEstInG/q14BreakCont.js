const numbers = [10, 25, -5, 40, 100];

for (const num of numbers) {
  if (num < 0) {
    continue; // Skip negative numbers
  }
  if (num === 40) {
    console.log("Found target 40! Stopping search.");
    break;    // Stop checking the rest of the list
  }
  console.log(num); // Logs: 10, 25
}

const userProfile = {
  username: "rohan_dev",
  role: "Admin",
  plan: "Pro"
};

for (const key in userProfile) {
  console.log(`${key}: ${userProfile[key]}`);
}
// Output:
// username: rohan_dev
// role: Admin
// plan: Pro


const statuses = ["Done", "Pending", "Done", "Cancelled", "Done"];
let doneCount = 0;

for (const status of statuses) {
  if (status === "Done") {
    doneCount++;
  }
}

console.log(`Total "Done" tasks: ${doneCount}`); // Total "Done" tasks: 3