import type { ProblemError } from '#lib/server/errors/problem.ts';

declare global {
  namespace App {
    interface Locals {
      problem?: ProblemError;
    }
  }
}

export {};
