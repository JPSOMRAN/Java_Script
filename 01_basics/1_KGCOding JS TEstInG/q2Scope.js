const appName = "TaskFlow"; 
// Locks the binding `appName` to `"TaskFlow"` — cannot be reassigned later
let taskCount = 0;          
// Creates a mutable binding `taskCount` starting at `0` — can be reassigned

taskCount = 1;              
// Valid — `taskCount` was declared with `let`, so its value updates to `1`
// appName = "NewName";
// // TypeError: Assignment to constant variable — `const` blocks reassignment