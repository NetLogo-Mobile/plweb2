// Global Error declarations for KaTeX type checking.

declare global {
  var Error: ErrorConstructor

  /** Allows unknown values as Error messages in type checks. */
  interface ErrorConstructor {
    new (message?: string | unknown): Error
    (message?: string | unknown): Error
  }
}

// Mark this file as a module so declare global augments the global scope.
export {}
