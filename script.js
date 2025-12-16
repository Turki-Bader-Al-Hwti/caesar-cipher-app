/**
 * =====================================================
 * Caesar Cipher Implementation
 * University Project - 2024
 * =====================================================
 * This script implements the Caesar Cipher algorithm
 * for both English and Arabic languages.
 * =====================================================
 */

// ====================
// Alphabet Definitions
// ====================

// English alphabet (lowercase and uppercase)
const ENGLISH_LOWER = "abcdefghijklmnopqrstuvwxyz"
const ENGLISH_UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

// Arabic alphabet (28 letters)
const ARABIC_ALPHABET = "ابتثجحخدذرزسشصضطظعغفقكلمنهوي"

// ====================
// Helper Functions
// ====================

/**
 * Detects if the text contains Arabic characters
 * @param {string} text - The input text to check
 * @returns {boolean} - True if Arabic, false otherwise
 */
function isArabicText(text) {
  // Arabic Unicode range pattern
  const arabicPattern = /[\u0600-\u06FF]/
  return arabicPattern.test(text)
}

/**
 * Sets the text direction based on content
 * @param {HTMLElement} element - The element to set direction for
 * @param {string} text - The text to analyze
 */
function setTextDirection(element, text) {
  if (isArabicText(text)) {
    element.setAttribute("dir", "rtl")
  } else {
    element.setAttribute("dir", "ltr")
  }
}

/**
 * Validates the shift key value
 * @param {number} key - The shift key to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function isValidKey(key) {
  return key >= 1 && key <= 25
}

// ====================
// Core Cipher Functions
// ====================

/**
 * Shifts a single character in an alphabet
 * @param {string} char - The character to shift
 * @param {string} alphabet - The alphabet to use
 * @param {number} shift - The shift amount (positive or negative)
 * @returns {string} - The shifted character
 */
function shiftCharacter(char, alphabet, shift) {
  // Find the position of the character in the alphabet
  const position = alphabet.indexOf(char)

  // If character is not in alphabet, return it unchanged
  if (position === -1) {
    return char
  }

  // Calculate new position with wrapping
  // Using modulo to wrap around the alphabet
  const alphabetLength = alphabet.length
  let newPosition = (position + shift) % alphabetLength

  // Handle negative positions (for decryption)
  if (newPosition < 0) {
    newPosition += alphabetLength
  }

  // Return the shifted character
  return alphabet[newPosition]
}

/**
 * Encrypts text using Caesar Cipher
 * @param {string} plaintext - The text to encrypt
 * @param {number} key - The shift key (1-25)
 * @returns {string} - The encrypted text
 */
function encrypt(plaintext, key) {
  // Initialize empty result string
  let ciphertext = ""

  // Process each character in the plaintext
  for (let i = 0; i < plaintext.length; i++) {
    const char = plaintext[i]

    // Check if it's a lowercase English letter
    if (ENGLISH_LOWER.includes(char)) {
      ciphertext += shiftCharacter(char, ENGLISH_LOWER, key)
    }
    // Check if it's an uppercase English letter
    else if (ENGLISH_UPPER.includes(char)) {
      ciphertext += shiftCharacter(char, ENGLISH_UPPER, key)
    }
    // Check if it's an Arabic letter
    else if (ARABIC_ALPHABET.includes(char)) {
      ciphertext += shiftCharacter(char, ARABIC_ALPHABET, key)
    }
    // Keep other characters unchanged (spaces, numbers, punctuation)
    else {
      ciphertext += char
    }
  }

  return ciphertext
}

/**
 * Decrypts text using Caesar Cipher
 * @param {string} ciphertext - The text to decrypt
 * @param {number} key - The shift key (1-25)
 * @returns {string} - The decrypted text
 */
function decrypt(ciphertext, key) {
  // Decryption is just encryption with negative shift
  // We simply reverse the shift direction
  return encrypt(ciphertext, -key)
}

// ====================
// UI Functions
// ====================

/**
 * Gets the plaintext from the textarea
 * @returns {string} - The plaintext value
 */
function getPlaintext() {
  return document.getElementById("plaintext").value
}

/**
 * Gets the shift key from the input
 * @returns {number} - The shift key value
 */
function getShiftKey() {
  return Number.parseInt(document.getElementById("shift-key").value, 10)
}

/**
 * Opens the modal with the result
 * @param {string} title - The modal title
 * @param {string} result - The result text to display
 */
function openModal(title, result) {
  // Set the modal title
  document.getElementById("modal-title").textContent = title

  // Set the result text
  const resultText = document.getElementById("result-text")
  resultText.textContent = result

  // Set text direction for the result box
  const resultBox = document.getElementById("result-box")
  setTextDirection(resultBox, result)

  // Show the modal
  document.getElementById("modal-overlay").classList.add("active")
}

/**
 * Closes the modal
 */
function closeModal() {
  document.getElementById("modal-overlay").classList.remove("active")
}

/**
 * Copies the result to clipboard
 */
function copyResult() {
  const resultText = document.getElementById("result-text").textContent

  // Use the Clipboard API
  navigator.clipboard
    .writeText(resultText)
    .then(() => {
      alert("Result copied successfully!")
    })
    .catch((err) => {
      alert("Failed to copy: " + err)
    })
}

/**
 * Shows an error message to the user
 * @param {string} message - The error message
 */
function showError(message) {
  alert(message)
}

// ====================
// Event Handlers
// ====================

/**
 * Handles the Encrypt button click
 */
function handleEncrypt() {
  // Get input values
  const plaintext = getPlaintext()
  const key = getShiftKey()

  // Validate inputs
  if (!plaintext.trim()) {
    showError("Please enter text to encrypt!")
    return
  }

  if (!isValidKey(key)) {
    showError("Please enter a valid key (1-25)!")
    return
  }

  // Perform encryption
  const ciphertext = encrypt(plaintext, key)

  openModal("Ciphertext", ciphertext)
}

/**
 * Handles the Decrypt button click
 */
function handleDecrypt() {
  // Get input values
  const ciphertext = getPlaintext()
  const key = getShiftKey()

  // Validate inputs
  if (!ciphertext.trim()) {
    showError("Please enter text to decrypt!")
    return
  }

  if (!isValidKey(key)) {
    showError("Please enter a valid key (1-25)!")
    return
  }

  // Perform decryption
  const plaintext = decrypt(ciphertext, key)

  openModal("Decrypted Text", plaintext)
}

// ====================
// Auto Text Direction
// ====================

/**
 * Sets up automatic RTL/LTR detection for the textarea
 */
function setupAutoDirection() {
  const textarea = document.getElementById("plaintext")

  // Listen for input changes
  textarea.addEventListener("input", () => {
    setTextDirection(textarea, textarea.value)
  })
}

// ====================
// Keyboard Shortcuts
// ====================

/**
 * Sets up keyboard shortcuts
 */
function setupKeyboardShortcuts() {
  document.addEventListener("keydown", (event) => {
    // Close modal with Escape key
    if (event.key === "Escape") {
      closeModal()
    }
  })
}

// ====================
// Initialize Application
// ====================

/**
 * Initializes the application when the page loads
 */
function init() {
  // Setup auto direction detection
  setupAutoDirection()

  // Setup keyboard shortcuts
  setupKeyboardShortcuts()

  // Log initialization message
  console.log("Caesar Cipher Application Initialized Successfully!")
}

// Run initialization when DOM is ready
document.addEventListener("DOMContentLoaded", init)
