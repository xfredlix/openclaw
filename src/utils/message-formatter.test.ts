import { describe, it, expect } from "vitest";
import { formatMessage, sanitizeInput } from "./message-formatter";

// Bug #24: Incomplete test coverage (only 2 of 8 functions tested)

describe("message-formatter", () => {
  // Bug #25: Only happy path tested, no edge cases
  it("should format a basic message", () => {
    const result = formatMessage("Hello world");
    expect(result).toBe("Hello world");
  });

  // Bug #26: Not testing the actual sanitization behavior
  it("should sanitize input", () => {
    const result = sanitizeInput("test");
    expect(result).toBeDefined();
  });

  // Bug #27: No tests for:
  // - XSS vulnerabilities
  // - HTML stripping
  // - Markdown escaping
  // - Truncation edge cases
  // - Unicode/emoji handling
  // - null/undefined inputs
  // - Very long strings
  // - Command injection
});
