// Contact form ki validation
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formSuccess = document.getElementById('formSuccess');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldError(input, errorEl, message) {
  if (message) {
    input.classList.add('invalid');
    errorEl.textContent = message;
  } else {
    input.classList.remove('invalid');
    errorEl.textContent = '';
  }
}

function validateName() {
  const value = nameInput.value.trim();
  if (!value) {
    setFieldError(nameInput, nameError, 'Name is required.');
    return false;
  }
  setFieldError(nameInput, nameError, '');
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (!value) {
    setFieldError(emailInput, emailError, 'Email is required.');
    return false;
  }
  if (!emailPattern.test(value)) {
    setFieldError(emailInput, emailError, 'Enter a valid email address.');
    return false;
  }
  setFieldError(emailInput, emailError, '');
  return true;
}

function validateMessage() {
  const value = messageInput.value.trim();
  if (!value) {
    setFieldError(messageInput, messageError, 'Message is required.');
    return false;
  }
  setFieldError(messageInput, messageError, '');
  return true;
}

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();
  formSuccess.textContent = '';

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isMessageValid = validateMessage();

  if (isNameValid && isEmailValid && isMessageValid) {
    formSuccess.textContent = 'Form submitted successfully.';
    contactForm.reset();
  }
});

nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
messageInput.addEventListener('input', validateMessage);

// Dynamic to-do list
const todoForm = document.getElementById('todoForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const emptyMessage = document.getElementById('emptyMessage');

function updateEmptyMessage() {
  if (taskList.children.length === 0) {
    emptyMessage.classList.remove('hidden');
  } else {
    emptyMessage.classList.add('hidden');
  }
}

function addTask(text) {
  const li = document.createElement('li');

  const taskText = document.createElement('span');
  taskText.textContent = text;

  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'remove-btn';
  removeBtn.textContent = 'Remove';
  removeBtn.addEventListener('click', function () {
    li.remove();
    updateEmptyMessage();
  });

  li.appendChild(taskText);
  li.appendChild(removeBtn);
  taskList.appendChild(li);
  updateEmptyMessage();
}

todoForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) {
    return;
  }
  addTask(text);
  taskInput.value = '';
  taskInput.focus();
});

updateEmptyMessage();
