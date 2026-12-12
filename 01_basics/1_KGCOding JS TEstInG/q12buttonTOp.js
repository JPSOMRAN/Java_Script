// function getButtonView(isDarkMode, isLoggedIn) {
//   const className = isDarkMode ? "btn-dark" : "btn-light";
//   const label = isLoggedIn ? "Logout" : "Login";
//   return { className, label };
// }

// console.log(getButtonView(true, false));  // { className: 'btn-dark', label: 'Login' }
// console.log(getButtonView(false, true)); // { className: 'btn-light', label: 'Logout' }

function getAuthButtonConfig(isDarkMode, isLoggedIn) {
  return {
    className: isDarkMode ? "btn-dark" : "btn-light",
    text: isLoggedIn ? "Logout" : "Login",
  };
}

console.log(getAuthButtonConfig(true, false)); // { className: 'btn-dark', text: 'Login' }