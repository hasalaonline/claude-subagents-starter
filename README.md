# claude-subagents-starter

Five practical [Claude Code subagents](https://code.claude.com/docs/en/sub-agents), plus a tiny cart module with a deliberate bug to try them on.

| Subagent | What it does | Tools | Model |
| --- | --- | --- | --- |
| `code-reviewer` | Reviews uncommitted changes | Read, Grep, Glob, Bash | sonnet |
| `test-runner` | Runs the tests, reports only failures | Bash, Read, Grep, Glob | haiku |
| `debugger` | Finds the root cause and makes the smallest fix | Read, Edit, Bash, Grep, Glob | inherit |
| `security-auditor` | Read-only security review | everything except Write, Edit, NotebookEdit | opus |
| `docs-keeper` | Keeps README and comments in step with the code | Read, Edit, Write, Grep, Glob | haiku |

## Try it

```bash
git clone https://github.com/hasalaonline/claude-subagents-starter
cd claude-subagents-starter
npm test          # one test fails on purpose
claude
```

Then ask Claude: "Run the tests, and if anything fails, debug it."

## Use them in your own project

Copy `.claude/agents/` into your repo and commit it, so the whole team gets the same subagents. For personal ones you want in every project, put the files in `~/.claude/agents/` instead.

Read every subagent before you install it: the ones with Bash or Edit can run commands and change files with your permissions.

## The cart module

- `subtotal(items)`: total of `price * qty` for each item.
- `applyDiscount(amount, percent)`: takes `percent`% off `amount`.
