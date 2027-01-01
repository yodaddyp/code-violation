# Set up a machine for agents to work as `yodaddyp-bot`

Do these steps on each new macOS machine. After them, Git and `gh` in this repo act as `yodaddyp-bot`, and every other repo stays as you.

You need Git 2.36 or later, `gh`, `jq` and Claude Code.

## 1. Make a token for this machine

Use one token for each machine. Then you can revoke one machine without stopping the others.

1. Sign in to GitHub as `yodaddyp-bot` in a private browser window.
2. Open https://github.com/settings/tokens.
3. Click **Generate new token**, then **Generate new token (classic)**.
4. Set **Note** to `code-violation agents (<machine name>)`.
5. Set **Expiration** to 90 days.
6. Select only **`public_repo`** and **`read:org`**.
7. Click **Generate token**, and copy the token.

## 2. Store the token in the Keychain

```sh
security add-generic-password -a yodaddyp-bot -s gh-token-code-violation -w
```

Paste the token when the command asks for it. To replace an old token, add `-U` to the command.

## 3. Add the Git config

Add these lines to the end of `~/.gitconfig`:

```ini
[includeIf "hasconfig:remote.*.url:git@github.com:yodaddyp/code-violation.git"]
	path = ~/.config/git/code-violation-bot.gitconfig
[includeIf "hasconfig:remote.*.url:https://github.com/yodaddyp/code-violation.git"]
	path = ~/.config/git/code-violation-bot.gitconfig
```

Make `~/.config/git/code-violation-bot.gitconfig` with this content:

```ini
[user]
	name = yodaddyp-bot
	email = 374044981+yodaddyp-bot@users.noreply.github.com
[commit]
	gpgsign = false
[url "https://github.com/"]
	insteadOf = git@github.com:
[credential]
	helper =
	helper = "!f() { echo username=x-access-token; echo password=$(security find-generic-password -a yodaddyp-bot -s gh-token-code-violation -w); }; f"
```

`gpgsign = false` stops Git from signing bot commits with your own key.

## 4. Add the Claude Code hook

Make `~/.claude/hooks/code-violation-gh-token.sh` with this content:

```bash
#!/usr/bin/env bash
set -euo pipefail

readonly BOT_REMOTE_PATTERN='github\.com[:/]yodaddyp/code-violation(\.git)?$'

is_code_violation_repo() {
  git remote get-url origin 2>/dev/null | grep -Eq "$BOT_REMOTE_PATTERN"
}

read_bot_token() {
  security find-generic-password -a yodaddyp-bot -s gh-token-code-violation -w 2>/dev/null
}

main() {
  [[ -n "${CLAUDE_ENV_FILE:-}" ]] || exit 0
  is_code_violation_repo || exit 0
  local token
  token="$(read_bot_token)" || { echo "code-violation: no bot token in the Keychain. gh acts as you." >&2; exit 0; }
  echo "export GH_TOKEN='$token'" >> "$CLAUDE_ENV_FILE"
}

main
```

Make it executable:

```sh
chmod +x ~/.claude/hooks/code-violation-gh-token.sh
```

Register the hook. This command keeps the hooks that you already have:

```sh
cp ~/.claude/settings.json ~/.claude/settings.json.bak
jq '.hooks.SessionStart += [{"hooks":[{"type":"command","command":"\"$HOME\"/.claude/hooks/code-violation-gh-token.sh","timeout":10}]}]' \
  ~/.claude/settings.json.bak > ~/.claude/settings.json
```

If `~/.claude/settings.json` does not exist, make it with `{}` first.

## 5. Check the setup

Run these commands in a clone of this repo:

```sh
git config user.name
git push --dry-run origin HEAD:refs/heads/tests/bot-push-check
E=$(mktemp); CLAUDE_ENV_FILE=$E ~/.claude/hooks/code-violation-gh-token.sh; (source $E; gh api user -q .login); rm -f $E
```

Expected results:

- The first command prints `yodaddyp-bot`.
- The dry-run push succeeds over `https://github.com/...`.
- The last command prints `yodaddyp-bot`.

In any other repo, `git config user.name` prints your own name.

Claude sessions that started before step 4 do not have the bot token. Start a new session.
