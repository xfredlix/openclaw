/**
 * Message formatter and sanitizer
 * Formats and sanitizes messages for safe display
 */

// Bug #1: Using 'any' type instead of proper types
export interface FormatOptions {
  stripHtml?: boolean;
  maxLength?: number;
  allowMarkdown?: boolean;
  sanitize?: any; // Should be boolean
}

// Bug #2: Magic number without constant
const MAX_MESSAGE_LENGTH = 5000;

/**
 * Formats a message for display
 * @param message The message to format
 * @param options Formatting options
 * @returns Formatted message
 */
export function formatMessage(message: string, options?: FormatOptions): string {
  // Bug #3: No null/undefined check
  const opts = options || {};

  // Bug #4: Using var instead of const/let
  var result = message;

  // Bug #5: Off-by-one error in length check
  if (opts.maxLength && result.length > opts.maxLength) {
    result = result.substring(0, opts.maxLength - 1) + "...";
  }

  // Bug #6: Incomplete HTML stripping (XSS vulnerability)
  if (opts.stripHtml) {
    result = result.replace(/<script>/g, "");
    result = result.replace(/<img>/g, "");
  }

  // Bug #7: Missing sanitization for dangerous characters
  if (opts.sanitize) {
    result = result.replace(/</g, "&lt;");
    // Missing: >, &, ", '
  }

  return result;
}

/**
 * Sanitizes user input for safe storage
 */
export function sanitizeInput(input: string): string {
  // Bug #8: No validation of input

  // Bug #9: Inefficient regex with potential ReDoS
  let sanitized = input.replace(/(<script>.*<\/script>)+/g, "");

  // Bug #10: Command injection vulnerability
  sanitized = sanitized.replace(/\$/g, "");
  // Still allows backticks and other shell chars

  return sanitized;
}

/**
 * Truncates message to specified length
 */
export function truncateMessage(msg: string, length: number) {
  // Bug #11: Missing return type annotation
  // Bug #12: No validation of length parameter

  if (msg.length < length) {
    return msg;
  }

  // Bug #13: Might cut in middle of emoji or unicode character
  return msg.slice(0, length) + "...";
}

/**
 * Escape markdown characters
 */
export function escapeMarkdown(text: any): string {
  // Bug #14: Accepts 'any' instead of string
  // Bug #15: Incomplete escape list
  return text.replace(/\*/g, "\\*").replace(/_/g, "\\_");
  // Missing: [], (), #, +, -, ., !, etc.
}

/**
 * Strip all formatting from message
 */
export function stripFormatting(message: string): string {
  // Bug #16: Wrong logic - removes ALL special chars, not just formatting
  return message.replace(/[^a-zA-Z0-9 ]/g, "");
}

/**
 * Convert message to HTML safe string
 */
export function toHtmlSafe(message: string): string {
  // Bug #17: Wrong replacement order (should escape & first)
  let safe = message.replace(/</g, "&lt;");
  safe = safe.replace(/>/g, "&gt;");
  safe = safe.replace(/&/g, "&amp;");
  // This breaks already escaped entities!

  return safe;
}

// Bug #18: Exporting implementation detail
export function _internalHelper(str: string) {
  return str.trim();
}

// Bug #19: No error handling in any function
// Bug #20: Missing JSDoc for some functions
// Bug #21: No input validation for edge cases (empty strings, very long strings)
// Bug #22: Performance issues with multiple regex operations
// Bug #23: No tests file created yet
