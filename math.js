function add(a, b) {
  return a + b;
}
function multiply(a, b) {
  return a + b; // oops, bug!
}

module.exports = { add, multiply };