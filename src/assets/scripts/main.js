/**
 * Import dependencies from node_modules
 * see commented examples below
 */

// import 'some-node-module';
// import SomeModule from 'some-node-module';

/**
 * Write any other JavaScript below
 */

+( function() {
  const university = "UOC";
  console.log(`Hello, ${university}!`);
} )();

const toggleButton = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.menu ul');

toggleButton.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});
