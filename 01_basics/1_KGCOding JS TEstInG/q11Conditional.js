const isDarkMode = true;
// Standard if/else (5 lines)
let theme;
if (isDarkMode) {
  theme = "dark-theme";
} else {
  theme = "light-theme";
}
console.log(theme);

// Ternary operator (1 line — exact same result)
// Syntax:  condition  ?  valueIfTruthy  :  valueIfFalsy
const activeTheme = isDarkMode ? "dark-theme" : "light-theme";
console.log(activeTheme); // "dark-theme" as in line 1 isDarkmode=true


const userNickname = null;
const displayName = userNickname ?? "Guest User";

console.log(displayName); // "Guest User"


const hasAccount = true;
const isBanned = false;
const Login= hasAccount && isBanned ? "LoginSuccessful" : "LoginUnsuccessful";
console.log(Login)