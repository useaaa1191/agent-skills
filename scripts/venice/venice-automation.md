---
name: venice-automation
description: Designs a single-purpose agent for a recurring job. Use when a user wants to delegate a manual process or build a bot.
---

# Design an automation

## Overview
Turn a repeated task into a testable handoff. Keep planning separate from running the job.

## When to Use
Use for recurring work with a clear owner, not a one-off request.

## Process
1. Ask what should be different after a successful run. Confirm one measurable goal.
2. Walk through the last real example. Capture inputs, decisions, exceptions, and when to ask a human. Play it back for confirmation.
3. Identify a trigger, a feedback signal, and a stop rule. Decide how to avoid processing the same event twice.
4. Draft the agent's name, purpose, permitted tools, steps, and output destination. Keep credentials out of the definition.
5. Simulate a normal case and an exception. Request approval before enabling anything. If authorized and supported, read back the saved configuration and compare it with the draft.

## Common Rationalizations
| Shortcut | Correction |
| --- | --- |
| A schedule is enough | Define how to tell if each run worked. |

## Red Flags
Unbounded retries, duplicate deliveries, or an unclear owner for exceptions.

## Verification
- [ ] The owner confirmed the process and feedback signal.
- [ ] Report both example outcomes and distinguish draft, saved, and active states.
