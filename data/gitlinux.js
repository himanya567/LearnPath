window.LEARNPATH_TRACKS = window.LEARNPATH_TRACKS || {};

(function () {
  const topics = [
    {
      title: 'Git basics & staging',
      desc: 'Track changes across working tree, staging area, and commit history.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'Git tracks project snapshots across three areas: Working Directory → Staging Area (`git add`) → Repository History (`git commit`).',
      notes: [
        'Run `git status` and `git diff` often before staging changes.',
        'Stage selectively with `git add file` or `git add -p` (patch mode).',
        'Write concise imperative commit messages: `"Add login validation"`, not `"fixed stuff"`.'
      ],
      code: 'git init\ngit status -s\ngit add README.md\ngit commit -m "Add project README"\ngit log -n 3 --oneline',
      output: '[main (root-commit) a1b2c3d] Add project README',
      tip: 'Use `git diff --staged` to inspect exactly what is about to be committed.',
      keys: ['git', 'init', 'add', 'commit', 'status', 'staging', 'diff']
    },
    {
      title: 'Branching & merging',
      desc: 'Isolate features on branches, merge cleanly, and resolve conflicts.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'Branches are lightweight pointers to commits. Keep `main` always working by developing features on short-lived branches (`git switch -c feat/name`).',
      notes: [
        'Prefer modern `git switch -c <branch>` over ambiguous `git checkout`.',
        'Fast-forward merges simply slide the branch pointer forward cleanly.',
        'On conflict, edit `<<<<<<< / ======= / >>>>>>>` markers, `git add`, then commit.'
      ],
      code: 'git switch -c feat/search\n# ...edit & commit...\ngit switch main\ngit merge feat/search\ngit branch -d feat/search',
      output: 'Updating a1b2c3d..e4f5g6h  Fast-forward',
      tip: 'Use `git branch -d` (lowercase) so Git stops you from deleting unmerged work.',
      keys: ['branch', 'merge', 'switch', 'checkout', 'conflict']
    },
    {
      title: 'Remotes, push, pull & PRs',
      desc: 'Collaborate on GitHub using fetch, pull, push, forks, and Pull Requests.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: '`git fetch` downloads remote commits without touching local files; `git pull` runs fetch + merge/rebase. Feature branches go live through Pull Requests (PRs).',
      notes: [
        'Use `git push -u origin main` once to set upstream tracking.',
        'Inspect remote URLs with `git remote -v`.',
        'Never force-push (`git push --force`) shared `main`; use `--force-with-lease` on personal branches.'
      ],
      code: 'git remote -v\ngit fetch origin\ngit pull --ff-only origin main\ngit push -u origin feat/search',
      output: 'Branch \'feat/search\' set up to track \'origin/feat/search\'.',
      tip: '`--ff-only` prevents accidental ugly merge commits when pulling `main`.',
      keys: ['remote', 'push', 'pull', 'fetch', 'github', 'pr', 'force-with-lease']
    },
    {
      title: '.gitignore & secrets safety',
      desc: 'Keep node_modules, build artifacts, and API keys out of Git forever.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: '`.gitignore` prevents untracked junk (`node_modules/`, `.env`, `*.log`) from entering commits. Once a secret is pushed, **rotate it immediately** — deleting it later leaves it in history.',
      notes: [
        'Remove an already-tracked file from Git without deleting locally: `git rm --cached .env`.',
        'Use `.env.example` with placeholder keys so teammates know required vars.',
        'Verify ignored rules with `git check-ignore -v path/to/file`.'
      ],
      code: 'cat << \'EOF\' > .gitignore\nnode_modules/\n.env\n*.log\n__pycache__/\nEOF\ngit check-ignore -v .env',
      output: '.gitignore:2:.env\t.env',
      tip: 'Always check `git status` before `git add .` so `.env` never sneaks in.',
      keys: ['gitignore', 'secret', 'env', 'cached', 'ignore']
    },
    {
      title: 'Linux navigation & files',
      desc: 'Move around confidently with pwd, ls, cd, cp, mv, rm, mkdir, and cat.',
      level: 'Basics',
      difficulty: 'Easy',
      lesson: 'Everything in Linux is organized under root `/`. Learning crisp CLI navigation makes servers, containers, and Git workflows effortless.',
      notes: [
        '`ls -lah` shows hidden dotfiles and human-readable file sizes.',
        '`cp -r` copies directories recursively; `mkdir -p a/b/c` creates parent folders safely.',
        'Double-check `rm -rf` paths — Linux terminal has NO recycle bin!'
      ],
      code: 'pwd\nmkdir -p learnpath/notes\nls -la learnpath\ncp learnpath/notes/a.txt learnpath/notes/b.txt 2>/dev/null || echo "ready"',
      output: 'ready',
      tip: 'Press `Tab` to autocomplete paths and `cd -` to jump back to your previous directory.',
      keys: ['linux', 'ls', 'cd', 'pwd', 'mkdir', 'cp', 'mv', 'rm']
    },
    {
      title: 'Pipes, redirection & grep',
      desc: 'Chain small Unix tools cleanly with `|`, `>`, `>>`, `2>`, grep, and wc.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'The Unix philosophy connects small focused tools using pipes (`|`), passing stdout of one command directly into stdin of the next.',
      notes: [
        '`>` overwrites target file; `>>` appends; `2>` redirects stderr.',
        '`grep -rn "pattern" .` searches recursively with line numbers.',
        'Count lines with `wc -l`, unique sorted items with `sort | uniq -c`.'
      ],
      code: 'printf "py\\nsql\\npy\\njs\\n" | sort | uniq -c | sort -nr',
      output: '      2 py\n      1 sql\n      1 js',
      tip: 'Add `2>&1` to merge stderr into stdout when capturing full logs.',
      keys: ['pipe', 'grep', 'redirect', 'stdout', 'stderr', 'uniq', 'wc']
    },
    {
      title: 'Permissions, users & sudo',
      desc: 'Read rwx bits, chmod octal modes, chown, and executable scripts.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'Linux permissions split into **Owner · Group · Others** with **r (4), w (2), x (1)**. Understanding `755` vs `644` vs `600` avoids security bugs.',
      notes: [
        '`644` (`rw-r--r--`): normal files; `755` (`rwxr-xr-x`): scripts/folders; `600`: SSH keys.',
        'Add executable bit to scripts with `chmod +x deploy.sh`.',
        'Avoid `chmod 777` — it grants full write/execute to everyone!'
      ],
      code: 'chmod 755 run.sh   # rwxr-xr-x\nchmod 600 ~/.ssh/id_ed25519  # owner read/write only\nls -l run.sh',
      output: '-rwxr-xr-x 1 user user 120 Dec 20 run.sh',
      tip: 'SSH refuses to use a private key if permissions are looser than `600`.',
      keys: ['chmod', 'chown', 'permission', 'rwx', 'sudo', '755', '600']
    },
    {
      title: 'Processes, ports & curl',
      desc: 'Inspect running tasks, kill hung servers, check ports, and test HTTP APIs.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'Use `ps`/`htop` for running processes, `ss -tulnp` for listening ports, and `curl` to verify APIs straight from the terminal.',
      notes: [
        '`kill PID` sends SIGTERM (polite stop); `kill -9 PID` sends SIGKILL (last resort).',
        '`curl -fsSL URL` fails cleanly on HTTP errors and follows redirects.',
        '`curl -I URL` fetches only HTTP response headers.'
      ],
      code: 'ps aux | grep python | head -n 3\nss -tulpn | grep 4173\ncurl -s -o /dev/null -w "%{http_code}\\n" http://127.0.0.1:4173/',
      output: '200',
      tip: 'Always try graceful `kill PID` before `kill -9 PID` so databases/apps flush cleanly.',
      keys: ['process', 'ps', 'kill', 'port', 'ss', 'curl', 'http']
    },
    {
      title: 'Bash scripting basics',
      desc: 'Write safe scripts with shebang, strict mode, vars, loops, and exit codes.',
      level: 'Core',
      difficulty: 'Medium',
      lesson: 'Bash automates repetitive builds and checks. Always start with `#!/usr/bin/env bash` and `set -euo pipefail` so errors stop immediately.',
      notes: [
        'Always double-quote variables (`"$file"`) to survive spaces in paths.',
        'Exit status `$?` is `0` for success and non-zero for errors.',
        'Use `[[ ... ]]` instead of single `[ ... ]` for safer conditionals in Bash.'
      ],
      code: '#!/usr/bin/env bash\nset -euo pipefail\nname="LearnPath"\necho "Hello, $name"',
      output: 'Hello, LearnPath',
      tip: '`-e` exit on error, `-u` error on unset var, `-o pipefail` catch failed piped commands.',
      keys: ['bash', 'script', 'shebang', 'pipefail', 'variable', 'exit code']
    },
    {
      title: 'Rebase, stash & cherry-pick',
      desc: 'Keep history linear, shelve WIP edits, and pull individual commits.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: '`git stash` temporarily saves unfinished edits. `git rebase` replays commits cleanly onto a newer base. `git cherry-pick` copies one specific commit.',
      notes: [
        'Golden rule: **never rebase shared public branches** like `main`!',
        '`git stash push -u -m "wip"` also stashes untracked new files.',
        '`git rebase -i HEAD~3` squashes messy WIP commits before opening a PR.'
      ],
      code: 'git stash push -m "wip navbar"\ngit switch main && git pull --ff-only\ngit switch feat/search\ngit rebase main\ngit stash pop',
      output: 'Successfully rebased and updated refs/heads/feat/search.',
      tip: 'Abort any messy rebase instantly with `git rebase --abort`.',
      keys: ['rebase', 'stash', 'cherry-pick', 'squash', 'interactive rebase']
    },
    {
      title: 'Undoing mistakes & reflog',
      desc: 'Safely revert commits, reset modes, and rescue lost commits via reflog.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'Git rarely truly loses committed work! `revert` creates a safe undo commit for shared history; `reset` rewinds local branch pointers; `reflog` rescues deleted commits.',
      notes: [
        '`git reset --soft HEAD~1`: undo commit, keep changes staged.',
        '`git reset --hard HEAD~1`: discards local edits permanently (watch out!).',
        '`git revert <hash>` is safe on pushed `main` because it adds history instead of rewriting.'
      ],
      code: 'git log --oneline -n 3\ngit reset --soft HEAD~1   # keep changes staged\ngit reflog -n 5           # safety net for recovering commits',
      output: 'a1b2c3d HEAD@{0}: reset: moving to HEAD~1',
      tip: 'Before panicking over a deleted branch or bad reset, check `git reflog`!',
      keys: ['revert', 'reset', 'reflog', 'undo', 'amend', 'restore']
    },
    {
      title: 'SSH, tar, find & GitHub Actions',
      desc: 'Use SSH keys, archive files, locate with find, and automate CI checks.',
      level: 'Advanced',
      difficulty: 'Hard',
      lesson: 'Production engineering ties Linux CLI tools together with SSH access, automated backups (`tar`), fast file queries (`find`), and CI pipelines (GitHub Actions).',
      notes: [
        '`find . -name "*.js" -type f` locates JS files cleanly.',
        '`tar -czf backup.tar.gz dir/` compresses; `tar -xzf` extracts.',
        'GitHub Actions YAML under `.github/workflows/` runs tests on every push/PR automatically.'
      ],
      code: 'find . -maxdepth 2 -name "*.js" | sort | head -n 4\ntar -czf archive.tar.gz data/',
      output: './app.js\n./data/c.js\n./data/cpp.js\n./data/dsa.js',
      tip: 'Use Ed25519 SSH keys (`ssh-keygen -t ed25519`) — shorter, faster, and stronger than RSA.',
      keys: ['ssh', 'tar', 'find', 'github actions', 'ci', 'workflow']
    }
  ];

  const questions = [
    [0, 'Which command stages changes before committing?', ['git save', 'git add', 'git push', 'git track'], 1, '`git add` moves changes into the staging area.', 'git add -p stages hunk by hunk.'],
    [0, 'Which command inspects staged changes right before committing?', ['git log', 'git diff --staged', 'git show-all', 'git status -v'], 1, 'Plain `git diff` shows unstaged changes only.', 'Always review staged diffs before committing.'],
    [0, 'What are Git’s three main local areas?', ['Web, DB, API', 'Working tree, Staging area (Index), Repository (.git)', 'Main, Dev, Prod', 'RAM, CPU, Disk'], 1, 'Snapshots move Working → Staging → Commit history.', 'git restore undoes working tree edits.'],
    [0, 'Which log command prints compact 1-line commit history?', ['git log --oneline', 'git history -s', 'git commits', 'git tree'], 0, 'Great with `--graph --decorate`.', 'git log --oneline --graph -n 10'],
    [1, 'Modern command to create AND switch to a new branch?', ['git new branch', 'git switch -c feat/x', 'git move feat/x', 'git fork feat/x'], 1, '`git switch` cleanly replaces overloaded `git checkout`.', 'git switch main returns to main.'],
    [1, 'Difference between `git branch -d` and `-D`?', ['Identical', '-d deletes only if merged; -D force-deletes even unmerged work', '-D renames', '-d is remote'], 1, 'Prefer `-d` to avoid losing commits accidentally.', 'Git warns you if branch is unmerged.'],
    [1, 'What do `<<<<<<<`, `=======`, `>>>>>>>` represent?', ['Git tags', 'Merge conflict markers between current and incoming changes', 'Comments', 'Rebase flags'], 1, 'Edit to final code, remove markers, `git add`, commit.', 'Abort anytime with `git merge --abort`.'],
    [1, 'What is a fast-forward merge?', ['Deletes history', 'Slides branch pointer forward when no divergence occurred', 'Creates 2 commits', 'Squashes'], 1, 'Produces completely linear history.', 'Happens when main didn’t move since branching.'],
    [2, 'Difference between `git fetch` and `git pull`?', ['Identical', 'fetch downloads only; pull fetches AND merges/rebases into current branch', 'pull is read-only', 'fetch deletes local'], 1, 'Fetch first when you want to inspect incoming changes safely.', 'git pull --ff-only prevents surprise merge commits.'],
    [2, 'Why prefer `--force-with-lease` over `--force` on your branch?', ['Faster', 'Refuses to overwrite teammate commits you haven’t fetched yet', 'Skips hooks', 'Deletes tags'], 1, 'Safety guard against clobbering remote work.', 'Never force-push shared main!'],
    [2, 'What does `-u` do in `git push -u origin feat/x`?', ['Uploads fast', 'Sets upstream tracking so future `git push`/`pull` need no args', 'Undoes commit', 'Unstages'], 1, 'Saves typing branch names repeatedly.', 'Short for `--set-upstream`.'],
    [2, 'How do you inspect configured remote repository URLs?', ['git url', 'git remote -v', 'git config list', 'git origin'], 1, 'Shows both fetch and push URLs.', 'origin usually points to GitHub.'],
    [3, 'You accidentally tracked `.env`. How do you untrack it WITHOUT deleting the file on disk?', ['rm .env', 'git rm --cached .env', 'git ignore .env', 'git delete .env'], 1, 'Then add `.env` to `.gitignore` and commit.', 'Rotate any secret that was already pushed!'],
    [3, 'If an API key was pushed to a public repo, what MUST you do FIRST?', ['Just delete it in a new commit', 'Revoke/rotate the key immediately', 'Rename the file', 'Close laptop'], 1, 'Git history preserves every prior commit forever.', 'Always rotate compromised keys first!'],
    [3, 'Which command explains WHICH `.gitignore` rule ignored a file?', ['git ls', 'git check-ignore -v file', 'git why file', 'git diff ignore'], 1, 'Pinpoints exact file and line number.', 'Super handy when rules overlap.'],
    [3, 'Should `node_modules/` be committed to Git?', ['Yes', 'No — list it in `.gitignore` and install from lockfile', 'Only CSS', 'Only tests'], 1, 'Commit `package.json` + `package-lock.json`, NOT `node_modules/`.', 'Keeps repos tiny and fast.'],
    [4, 'Which command shows hidden dotfiles with human-readable sizes?', ['ls', 'ls -lah', 'dir -s', 'pwd -a'], 1, '`-l` long, `-a` all (hidden), `-h` human KB/MB/GB.', 'Dotfiles start with `.` like `.gitignore`.'],
    [4, 'Which command creates nested directories `a/b/c` in one shot?', ['mkdir a/b/c', 'mkdir -p a/b/c', 'touch -p a/b/c', 'cp -d a/b/c'], 1, '`-p` succeeds silently even if folders already exist.', 'Idempotent and safe in scripts.'],
    [4, 'What does `cd -` do?', ['Goes to root /', 'Switches back to the previous working directory', 'Goes home', 'Deletes dir'], 1, 'Huge time-saver bouncing between two folders.', '`cd ~` or bare `cd` goes home.'],
    [4, 'Why be extra cautious with `rm -rf` in Linux?', ['Slow', 'Deletes immediately with no Trash/Recycle Bin undo', 'Only removes empty', 'Needs reboot'], 1, 'Verify paths with `ls` first before running `rm -rf`.', 'Never run `rm -rf $EMPTY_VAR/*`!'],
    [5, 'What does the pipe `|` operator do?', ['Logical OR', 'Feeds stdout of left command into stdin of right command', 'Saves file', 'Background job'], 1, 'Chains small Unix utilities into data pipelines.', 'cat app.log | grep ERROR | wc -l'],
    [5, 'Difference between `>` and `>>` redirection?', ['Identical', '> overwrites file; >> appends to end of file', '>> deletes file', '> writes stderr'], 1, 'Use `2>` for stderr and `2>&1` to merge into stdout.', 'Always check before `>` wipes an existing log!'],
    [5, 'Which grep flags search recursively with line numbers?', ['grep -a', 'grep -rn "pattern" .', 'grep -z', 'grep -p'], 1, 'Add `-i` for case-insensitive matching.', 'ripgrep (`rg`) is an even faster modern alternative.'],
    [5, 'Why run `sort` right before `uniq`?', ['Style', '`uniq` only collapses ADJACENT duplicate lines', 'Alphabetical output only', 'Speed'], 1, '`sort | uniq -c` counts every unique line properly.', 'Unsorted duplicates stay separate without sort!'],
    [6, 'What does octal permission `755` mean?', ['Everyone full access', 'Owner rwx (7), Group r-x (5), Others r-x (5)', 'Owner read only', 'Hidden file'], 1, 'r=4, w=2, x=1 (4+2+1=7, 4+1=5).', 'Standard for executable scripts & directories.'],
    [6, 'Which permission should an SSH private key (`id_ed25519`) have?', ['777', '600 (owner read/write only)', '644', '755'], 1, 'SSH rejects keys accessible by group or others.', 'chmod 600 ~/.ssh/id_ed25519'],
    [6, 'Why avoid `chmod 777`?', ['Slower', 'Grants read, write, and execute to every user on the system (security risk)', 'Breaks Git', 'Deletes file'], 1, 'Use least-privilege (`644` files, `755` dirs/scripts).', 'Never fix permission errors blindly with 777!'],
    [6, 'Which command makes `deploy.sh` executable?', ['run deploy.sh', 'chmod +x deploy.sh', 'chown deploy.sh', 'exec -r deploy.sh'], 1, 'Run it with `./deploy.sh` afterwards.', 'Remember the `#!/usr/bin/env bash` first line.'],
    [7, 'Difference between `kill PID` and `kill -9 PID`?', ['Same', 'SIGTERM lets process clean up gracefully; SIGKILL terminates immediately', 'kill -9 pauses', 'kill deletes file'], 1, 'Try graceful stop first; use `-9` only if hung.', 'SIGTERM = 15, SIGKILL = 9.'],
    [7, 'Which `curl` flag prints only HTTP response headers?', ['-d', '-I', '-o', '-X'], 1, 'Useful to verify status codes, caching, and redirects.', 'curl -fsSL checks errors cleanly in scripts.'],
    [7, 'Which command lists listening TCP/UDP ports?', ['ls -p', 'ss -tulnp', 'pwd -p', 'cat /ports'], 1, 'Replaces older `netstat -tulnp`.', 'Shows which PID holds port 4173 or 3000.'],
    [7, 'Why run dev servers with proper background management rather than closing terminal?', ['Speed', 'Closing terminal sends SIGHUP killing foreground/plain child jobs', 'Less RAM', 'Required for HTTP'], 1, 'Use systemd, tmux, or container/daemon runners.', 'tmux keeps long-running sessions alive safely.'],
    [8, 'What does `set -euo pipefail` do at the top of a Bash script?', ['Prints colors', 'Exits on error (-e), unset var (-u), or failed piped command', 'Loops forever', 'Runs parallel'], 1, 'Prevents silent half-broken scripts from continuing.', 'Best practice for every production Bash script!'],
    [8, 'Why always quote `"$file"` in Bash?', ['Style', 'Unquoted vars split on spaces and expand globs (`*`)', 'Faster', 'Required syntax'], 1, '`"my file.txt"` breaks `rm $file` if unquoted!', 'Always write `"$var"`.'],
    [8, 'What value in `$?` indicates the previous command succeeded?', ['1', '0', '200', 'true'], 1, 'Any non-zero exit code signals failure.', '0 = OK in Unix/POSIX.'],
    [8, 'Recommended portable shebang line for Bash scripts?', ['#!/bin/sh', '#!/usr/bin/env bash', '#!bash', '// bash'], 1, 'Finds bash anywhere on `PATH` across Linux/macOS.', 'Save with LF (Unix) line endings.'],
    [9, 'Golden rule of `git rebase`?', ['Always rebase main', 'Never rebase shared public branches others base work on', 'Only rebase tags', 'Never resolve conflicts'], 1, 'Rebasing rewrites commit SHAs.', 'Safe on your own local/feature branch.'],
    [9, 'What does `git stash push -u` include that plain `git stash` skips?', ['Remote tags', 'Untracked newly created files', 'Ignored .env', 'Reflog'], 1, 'Restore with `git stash pop`.', 'List stashes via `git stash list`.'],
    [9, 'Which command applies ONE specific commit from another branch?', ['git grab', 'git cherry-pick <hash>', 'git pluck', 'git pull-one'], 1, 'Great for backporting a single hotfix commit.', 'Copies the diff as a fresh commit on current branch.'],
    [9, 'How do you cancel a rebase that ran into messy conflicts?', ['git reset --soft', 'git rebase --abort', 'git quit', 'rm -rf .git'], 1, 'Restores branch cleanly to its pre-rebase state.', 'Zero risk to experiment when you know --abort!'],
    [10, 'Best undo command for a commit ALREADY pushed to shared `main`?', ['git reset --hard', 'git revert <hash>', 'git rebase -i', 'force push'], 1, '`revert` adds a new inverse commit without rewriting history.', 'Teammates can pull cleanly with zero conflicts.'],
    [10, 'What does `git reset --soft HEAD~1` do?', ['Deletes files', 'Undoes last commit while keeping changes staged', 'Unstages only', 'Pushes'], 1, 'Ideal for fixing a commit message or splitting commits.', '`--hard` wipes edits — be careful!'],
    [10, 'What Git tool rescues "lost" commits after a bad reset or branch delete?', ['git trash', 'git reflog', 'git backup', 'git ls-files'], 1, 'Tracks every movement of HEAD locally (~90 days).', 'Find old SHA and `git checkout -b rescue <sha>`.'],
    [10, 'Command to discard unstaged edits to a single file safely?', ['git clean -fdx', 'git restore <file>', 'git rm <file>', 'git revert <file>'], 1, 'Replaces older `git checkout -- <file>`.', 'Use `git restore --staged <file>` to unstage.'],
    [11, 'Which SSH key algorithm is the modern default?', ['DSA', 'Ed25519 (`ssh-keygen -t ed25519`)', 'MD5', 'SHA1'], 1, 'Stronger, shorter, and faster than legacy RSA-2048.', 'Keep private key secret; share `.pub` only.'],
    [11, 'Which `tar` flags create a gzipped archive?', ['-xzf', '-czf', '-tzf', '-dzf'], 1, 'c=create, x=extract, z=gzip, f=filename.', 'tar -czf backup.tar.gz folder/'],
    [11, 'Where do GitHub Actions CI workflow YAML files live?', ['ci.yml', '.github/workflows/*.yml', 'actions/main.yml', '.git/ci.yml'], 1, 'Automatically runs checks on every push or Pull Request.', 'Awesome resume signal!'],
    [11, 'Which command finds all `.js` files inside current directory?', ['grep "*.js"', 'find . -name "*.js" -type f', 'ls -r *.js', 'locate only'], 1, 'Pair with `-exec` or `xargs` for batch actions.', 'Add `-maxdepth 2` to limit recursion depth.']
  ];

  const quickNotes = {
    git: {
      label: 'Git Daily',
      topicIdx: 0,
      items: [
        ['Save flow', '<code>git status</code> → <code>git add -p</code> → <code>git commit -m "..."</code>.'],
        ['Branch', '<code>git switch -c feat/name</code> (prefer <code>branch -d</code>).'],
        ['Sync', '<code>git pull --ff-only</code> · <code>push --force-with-lease</code>.'],
        ['Untrack', '<code>git rm --cached .env</code> + add to <code>.gitignore</code>.']
      ]
    },
    undo: {
      label: 'Undo & Rescue',
      topicIdx: 10,
      items: [
        ['Shared main', 'Always <code>git revert &lt;hash&gt;</code> (never rewrite).'],
        ['Keep staged', '<code>git reset --soft HEAD~1</code>.'],
        ['Discard file', '<code>git restore &lt;file&gt;</code> / <code>--staged</code>.'],
        ['Safety net', '<code>git reflog</code> rescues lost commits!']
      ]
    },
    linux: {
      label: 'Linux CLI',
      topicIdx: 5,
      items: [
        ['Inspect', '<code>ls -lah</code> · <code>cd -</code> · <code>mkdir -p a/b</code>.'],
        ['Pipes', '<code>cmd | grep -rn "x" . | wc -l</code> · <code>sort | uniq -c</code>.'],
        ['Redirect', '<code>&gt;</code> overwrite · <code>&gt;&gt;</code> append · <code>2&gt;&amp;1</code> merge stderr.'],
        ['Find/tar', '<code>find . -name "*.js"</code> · <code>tar -czf out.tar.gz dir/</code>.']
      ]
    },
    perms: {
      label: 'Perms & Net',
      topicIdx: 6,
      items: [
        ['Modes', '<code>644</code> files · <code>755</code> scripts/dirs · <code>600</code> SSH keys.'],
        ['Avoid', 'Never run <code>chmod 777</code> or blind <code>rm -rf</code>.'],
        ['Ports', '<code>ss -tulnp</code> · graceful <code>kill PID</code> before <code>-9</code>.'],
        ['curl', '<code>curl -fsSL</code> or <code>curl -I</code> for headers.']
      ]
    },
    bash: {
      label: 'Bash & CI',
      topicIdx: 8,
      items: [
        ['Header', '<code>#!/usr/bin/env bash</code> + <code>set -euo pipefail</code>.'],
        ['Quotes', 'Always wrap <code>"$var"</code> to survive spaces.'],
        ['Exit code', '<code>0</code> = success · non-zero = error (<code>$?</code>).'],
        ['CI YAML', 'Store workflows in <code>.github/workflows/*.yml</code>.']
      ]
    }
  };

  const importantQuestions = [
    { topicIdx: 0, difficulty: 'Easy', tag: 'Exam', q: 'Initialize a Git repo, stage README, and commit.', approach: 'Core 3-step Git workflow.', code: 'git init\ngit add README.md\ngit commit -m "Initial commit"', output: '[main (root-commit)] Initial commit' },
    { topicIdx: 0, difficulty: 'Medium', tag: 'Coding', q: 'Inspect staged vs unstaged diffs separately.', approach: 'Use `--staged` for index diff.', code: 'git diff            # working tree vs index\ngit diff --staged   # index vs HEAD', output: 'Shows separate unstaged and staged hunks' },
    { topicIdx: 0, difficulty: 'Hard', tag: 'Interview', q: 'Stage only specific lines inside a file interactively.', approach: 'Use patch mode `git add -p`.', code: 'git add -p app.js\n# press y (yes), n (no), or s (split hunk)', output: 'Clean atomic commit with only related edits' },
    { topicIdx: 0, difficulty: 'Expert', tag: 'System', q: 'Render a crisp graph of all branches and tags in terminal.', approach: 'Combine `--graph --decorate --oneline --all`.', code: 'git log --oneline --graph --decorate --all -n 10', output: '* e4f5a1b (HEAD -> main) Merge feat/search' },
    { topicIdx: 1, difficulty: 'Easy', tag: 'Exam', q: 'Create and switch to a new feature branch.', approach: 'Use `git switch -c`.', code: 'git switch -c feat/dark-mode', output: 'Switched to a new branch \'feat/dark-mode\'' },
    { topicIdx: 1, difficulty: 'Medium', tag: 'Coding', q: 'Merge a branch cleanly using fast-forward or standard merge and delete it.', approach: 'Switch to main, merge, then `branch -d`.', code: 'git switch main\ngit merge feat/dark-mode\ngit branch -d feat/dark-mode', output: 'Deleted branch feat/dark-mode.' },
    { topicIdx: 1, difficulty: 'Hard', tag: 'Interview', q: 'Locate conflict files cleanly and abort if needed.', approach: 'Use `git diff --name-only --diff-filter=U`.', code: 'git diff --name-only --diff-filter=U\n# Or abort: git merge --abort', output: 'Lists only conflicted files' },
    { topicIdx: 1, difficulty: 'Expert', tag: 'System', q: 'Find which commit introduced a bug using binary search (`git bisect`).', approach: 'Halves search range across hundreds of commits in O(log n) steps!', code: 'git bisect start\ngit bisect bad HEAD\ngit bisect good v1.0\n# run tests -> git bisect good/bad -> git bisect reset', output: 'Identifies exact offending commit SHA' },
    { topicIdx: 2, difficulty: 'Easy', tag: 'Exam', q: 'Check remote URLs and push a new branch with upstream tracking.', approach: 'Pair `-u` with first push.', code: 'git remote -v\ngit push -u origin feat/dark-mode', output: 'origin https://github.com/user/repo.git' },
    { topicIdx: 2, difficulty: 'Medium', tag: 'Coding', q: 'Sync main safely without ever creating accidental merge commits.', approach: 'Pass `--ff-only` to `git pull`.', code: 'git fetch origin\ngit pull --ff-only origin main', output: 'Already up to date.' },
    { topicIdx: 2, difficulty: 'Hard', tag: 'System', q: 'Force-push your own rebased feature branch safely.', approach: 'Use `--force-with-lease` so remote teammate commits are protected.', code: 'git push --force-with-lease origin feat/search', output: '+ e4f5a1b...9c8d7e6 feat/search -> feat/search (forced update)' },
    { topicIdx: 2, difficulty: 'Expert', tag: 'System', q: 'Configure an `upstream` remote to keep a forked repo synced.', approach: 'Fetch upstream and fast-forward/merge into local main.', code: 'git remote add upstream https://github.com/org/repo.git\ngit fetch upstream\ngit merge --ff-only upstream/main', output: 'Fork main synced cleanly with upstream' },
    { topicIdx: 3, difficulty: 'Easy', tag: 'Exam', q: 'Create a standard `.gitignore` ignoring logs, env secrets, and deps.', approach: 'List globs & folders once before committing.', code: 'printf "node_modules/\\n.env\\n*.log\\n__pycache__/\\n" > .gitignore', output: '.gitignore ready' },
    { topicIdx: 3, difficulty: 'Medium', tag: 'Interview', q: 'Stop tracking an already-committed `.env` file without deleting it locally.', approach: 'Remove strictly from index with `--cached`.', code: 'git rm --cached .env\necho ".env" >> .gitignore\ngit commit -m "Untrack .env"', output: 'rm \'.env\' (file kept on disk)' },
    { topicIdx: 3, difficulty: 'Hard', tag: 'System', q: 'Debug why a file IS or IS NOT ignored by Git.', approach: 'Use `git check-ignore -v`.', code: 'git check-ignore -v build/app.js', output: '.gitignore:4:build/\tbuild/app.js' },
    { topicIdx: 3, difficulty: 'Expert', tag: 'System', q: 'Configure a global gitignore file for OS junk (`.DS_Store`, Thumbs.db).', approach: 'Avoid cluttering every project repo individually.', code: 'git config --global core.excludesfile ~/.gitignore_global\nprintf ".DS_Store\\nThumbs.db\\n" >> ~/.gitignore_global', output: 'Global OS ignore active across all repos' },
    { topicIdx: 4, difficulty: 'Easy', tag: 'Exam', q: 'Create nested folders and list files with sizes and hidden items.', approach: '`mkdir -p` + `ls -lah`.', code: 'mkdir -p src/components && ls -lah src', output: 'drwxr-xr-x components' },
    { topicIdx: 4, difficulty: 'Medium', tag: 'Coding', q: 'Count files inside a directory and check disk usage concisely.', approach: 'Use `du -sh` and `ls -1 | wc -l`.', code: 'du -sh . && ls -1 | wc -l', output: '1.2M  .\n8' },
    { topicIdx: 4, difficulty: 'Hard', tag: 'Coding', q: 'Jump back and forth between two deep directories instantly.', approach: '`cd -` swaps to `$OLDPWD`.', code: 'cd /var/log && cd /home/user && cd -', output: '/var/log' },
    { topicIdx: 4, difficulty: 'Expert', tag: 'System', q: 'Copy files preserving timestamps, symlinks, and permissions recursively.', approach: 'Use `cp -a` (archive mode).', code: 'cp -a source_dir/ backup_dir/', output: 'Exact metadata-preserving recursive copy' },
    { topicIdx: 5, difficulty: 'Easy', tag: 'Exam', q: 'Count occurrences of `"ERROR"` inside a log file case-insensitively.', approach: 'Use `grep -ic`.', code: 'printf "info\\nerror\\nERROR\\n" | grep -ic "error"', output: '2' },
    { topicIdx: 5, difficulty: 'Medium', tag: 'Coding', q: 'Find the top 2 most frequent words in input using Unix pipes.', approach: 'Chain `sort | uniq -c | sort -nr | head -n 2`.', code: 'printf "py\\njs\\npy\\nsql\\npy\\njs\\n" | sort | uniq -c | sort -nr | head -n 2', output: '      3 py\n      2 js' },
    { topicIdx: 5, difficulty: 'Hard', tag: 'Coding', q: 'Redirect stdout and stderr into separate files for clean debugging.', approach: '`1>` (or `>`) for stdout, `2>` for stderr.', code: 'command > out.log 2> err.log\n# Or merge both: command > all.log 2>&1', output: 'Cleanly separated stdout/stderr logs' },
    { topicIdx: 5, difficulty: 'Expert', tag: 'System', q: 'Extract and aggregate CSV column 2 values using `awk`.', approach: 'Set delimiter `-F,` and accumulate totals in `awk`.', code: 'printf "a,10\\nb,25\\nc,15\\n" | awk -F, \'{sum+=$2} END{print sum}\'', output: '50' },
    { topicIdx: 6, difficulty: 'Easy', tag: 'Exam', q: 'Make a script executable for everyone while restricting write to owner.', approach: '`chmod 755 script.sh`.', code: 'chmod 755 script.sh', output: '-rwxr-xr-x' },
    { topicIdx: 6, difficulty: 'Medium', tag: 'System', q: 'Lock down SSH private key permissions so OpenSSH accepts it.', approach: '`chmod 600` (owner read/write only).', code: 'chmod 700 ~/.ssh && chmod 600 ~/.ssh/id_ed25519', output: 'drwx------ .ssh / -rw------- id_ed25519' },
    { topicIdx: 6, difficulty: 'Hard', tag: 'System', q: 'Change ownership recursively to user `app` and group `staff`.', approach: 'Use `chown -R user:group`.', code: 'sudo chown -R app:staff /srv/learnpath', output: 'Updated owner & group recursively' },
    { topicIdx: 6, difficulty: 'Expert', tag: 'System', q: 'Explain sticky bit (`1777`) on `/tmp`.', approach: 'Allows everyone to write files while stopping users from deleting others’ files.', code: 'ls -ld /tmp', output: 'drwxrwxrwt root root /tmp' },
    { topicIdx: 7, difficulty: 'Easy', tag: 'Exam', q: 'Check HTTP status code of a URL with `curl` without printing body.', approach: 'Discard body to `/dev/null` and format `-w "%{http_code}"`.', code: 'curl -s -o /dev/null -w "%{http_code}\\n" http://127.0.0.1:4173/', output: '200' },
    { topicIdx: 7, difficulty: 'Medium', tag: 'Coding', q: 'Find which process holds port 4173.', approach: 'Use `ss -tulnp` (or `lsof -i :4173`).', code: 'ss -tulpn | grep 4173', output: 'LISTEN 0 5 127.0.0.1:4173 ... users:(("python3",...))' },
    { topicIdx: 7, difficulty: 'Hard', tag: 'System', q: 'Send a JSON POST request with `curl` cleanly.', approach: 'Set `-X POST`, Content-Type header, and `-d`.', code: 'curl -s -X POST -H "Content-Type: application/json" -d \'{"track":"SQL"}\' https://httpbin.org/post', output: 'Posts JSON payload with proper Content-Type' },
    { topicIdx: 7, difficulty: 'Expert', tag: 'System', q: 'Stop a hung process politely first, escalating to SIGKILL only if needed.', approach: 'SIGTERM gives apps time to flush files and close DB sockets.', code: 'kill 12345 && sleep 2\nkill -0 12345 2>/dev/null && kill -9 12345 || echo "stopped"', output: 'stopped' },
    { topicIdx: 8, difficulty: 'Easy', tag: 'Exam', q: 'Write a strict-mode Bash script printing arguments safely.', approach: 'Always use `set -euo pipefail` and quote `"$@"`.', code: '#!/usr/bin/env bash\nset -euo pipefail\nprintf "Arg: %s\\n" "one" "two"', output: 'Arg: one\nArg: two' },
    { topicIdx: 8, difficulty: 'Medium', tag: 'Coding', q: 'Provide a default fallback for an optional env var in Bash.', approach: 'Parameter expansion `${VAR:-default}`.', code: 'PORT="${PORT:-4173}"\necho "Serving on $PORT"', output: 'Serving on 4173' },
    { topicIdx: 8, difficulty: 'Hard', tag: 'System', q: 'Register cleanup on script exit or error using `trap`.', approach: 'Deletes temp files reliably even when script crashes.', code: 'tmp="$(mktemp)"\ntrap \'rm -f "$tmp"\' EXIT\necho "safe temp: $tmp"', output: 'Temp file auto-removed on EXIT' },
    { topicIdx: 8, difficulty: 'Expert', tag: 'System', q: 'Check required CLI tools exist before running a deployment script.', approach: 'Loop with `command -v "$cmd" >/dev/null`.', code: 'for cmd in git node python3; do\n  command -v "$cmd" >/dev/null || { echo "Missing $cmd" >&2; exit 1; }\ndone\necho "All tools present"', output: 'All tools present' },
    { topicIdx: 9, difficulty: 'Easy', tag: 'Exam', q: 'Temporarily shelve uncommitted work and restore it after switching branches.', approach: '`git stash push` / `git stash pop`.', code: 'git stash push -u -m "wip"\ngit switch main\n# ...\ngit switch - && git stash pop', output: 'WIP restored cleanly' },
    { topicIdx: 9, difficulty: 'Medium', tag: 'Interview', q: 'Update a feature branch onto latest `main` cleanly with rebase.', approach: 'Replays feature commits on top of main for linear history.', code: 'git fetch origin\ngit rebase origin/main', output: 'Successfully rebased feature branch' },
    { topicIdx: 9, difficulty: 'Hard', tag: 'Interview', q: 'Squash last 3 messy WIP commits into 1 clean PR commit.', approach: 'Interactive rebase changing `pick` -> `squash` (or `fixup`).', code: 'git rebase -i HEAD~3\n# change lines 2 & 3 from pick to squash', output: '3 commits squashed into 1 clean commit' },
    { topicIdx: 9, difficulty: 'Expert', tag: 'System', q: 'Apply a single bugfix commit from `main` to a `release/v1` branch.', approach: 'Use `git cherry-pick -x <sha>` to record source hash.', code: 'git switch release/v1\ngit cherry-pick -x a1b2c3d', output: 'Hotfix applied with "(cherry picked from commit ...)" note' },
    { topicIdx: 10, difficulty: 'Easy', tag: 'Exam', q: 'Fix a typo in your last unpushed commit message.', approach: '`git commit --amend -m "..."`.', code: 'git commit --amend -m "Add SQL window functions"', output: 'Amended last commit cleanly' },
    { topicIdx: 10, difficulty: 'Medium', tag: 'Interview', q: 'Undo a commit already pushed to shared `main` safely.', approach: '`git revert` appends an inverse commit.', code: 'git revert --no-edit a1b2c3d', output: 'Reverted commit safely without history rewrite' },
    { topicIdx: 10, difficulty: 'Hard', tag: 'Interview', q: 'Rescue a branch that was deleted by mistake.', approach: 'Find its tip commit in `git reflog` and recreate branch.', code: 'git reflog -n 10\ngit switch -c rescued <lost-sha>', output: 'Branch restored with all commits intact' },
    { topicIdx: 10, difficulty: 'Expert', tag: 'System', q: 'Unstage a file accidentally added with `git add` without losing edits.', approach: 'Use modern `git restore --staged <file>`.', code: 'git restore --staged notes.txt', output: 'File kept modified in working tree, removed from staging' },
    { topicIdx: 11, difficulty: 'Easy', tag: 'Exam', q: 'Generate an Ed25519 SSH key pair for GitHub authentication.', approach: 'Faster and more secure than legacy RSA.', code: 'ssh-keygen -t ed25519 -C "you@example.com"', output: 'Created ~/.ssh/id_ed25519 & .pub' },
    { topicIdx: 11, difficulty: 'Medium', tag: 'Coding', q: 'Find all `.js` files modified within the last 7 days.', approach: 'Combine `-name` and `-mtime -7`.', code: 'find . -type f -name "*.js" -mtime -7', output: 'Lists recently edited JS files' },
    { topicIdx: 11, difficulty: 'Hard', tag: 'System', q: 'Create and verify a gzipped tarball backup.', approach: '`-czf` creates, `-tzf` lists contents without extracting.', code: 'tar -czf backup.tar.gz data/ && tar -tzf backup.tar.gz | head -n 3', output: 'data/\ndata/c.js\ndata/cpp.js' },
    { topicIdx: 11, difficulty: 'Expert', tag: 'System', q: 'Automate syntax checks on every push with a GitHub Actions workflow.', approach: 'Place YAML under `.github/workflows/verify.yml`.', code: 'name: Verify\non: [push, pull_request]\njobs:\n  check:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: node --check app.js', output: 'Runs automated verification on every push & PR' }
  ];

  window.LEARNPATH_TRACKS.git = {
    id: 'git',
    name: 'Git & Linux',
    shortName: 'Git/Linux',
    lang: 'bash',
    tagline: 'Ship confidently with Git workflows, Linux CLI, Bash scripting, and CI.',
    learnTitle: 'Explore Git & Linux',
    learnSub: 'Essential developer tooling for internships, deployments, and team collaboration.',
    tutorTitle: 'Git & Linux tutor',
    tutorSub: 'Ask about any of the 12 Git/Linux topics, branching, rebase, grep, chmod, or Bash.',
    tutorIntro: 'Hi! I cover all 12 Git & Linux topics in LearnPath. Ask about git add/commit, branching, merge conflicts, rebase, reflog, pipes/grep, chmod, curl, Bash, or type "what next?".',
    tutorPlaceholder: 'Ask about Git/Linux (e.g. rebase, stash, reflog, grep, chmod)...',
    tutorFallback: 'Try asking about staging, branching, remotes, .gitignore, Linux navigation, pipes/grep, chmod, processes/curl, Bash scripting, rebase/stash, revert/reflog, or SSH/CI.',
    notesTitle: 'Built-in Git & Linux cheat sheet',
    notesSub: 'Daily Git flow, undo safety net, Unix pipes, permissions, and Bash.',
    codeFilename: 'terminal.sh',
    docsBtnLabel: 'Docs ↗',
    docsModalLabel: 'Git docs ↗',
    defaultCheatKey: 'git',
    levelLabels: { Basics: 'Daily Git & CLI', Core: 'Pipes, Perms & Bash', Advanced: 'History & DevOps' },
    shortLevelLabels: { Basics: 'Beginner', Core: 'Core', Advanced: 'Advanced' },
    promptChips: [
      ['What next?', 'What should I learn next?'],
      ['Branching', 'Explain git branch and merge'],
      ['Rebase', 'Explain rebase vs stash'],
      ['Undo/Reflog', 'Explain git revert reset reflog'],
      ['Pipes/grep', 'Explain pipes and grep'],
      ['Permissions', 'Explain chmod 755 600']
    ],
    resources: [
      { label: 'Pro Git Book (Free)', url: 'https://git-scm.com/book/en/v2' },
      { label: 'Oh My Git! Game', url: 'https://ohmygit.org/' },
      { label: 'Linux Journey', url: 'https://linuxjourney.com/' },
      { label: 'Missing Semester (MIT)', url: 'https://missing.csail.mit.edu/' },
      { label: 'GitHub Docs', url: 'https://docs.github.com/en/get-started' }
    ],
    getDocsUrl: (topic) => /git|branch|remote|rebase|undo|ssh/i.test(topic.title) ? 'https://git-scm.com/docs' : 'https://ss64.com/bash/',
    getYtQuery: (topic) => `${topic.title} tutorial`,
    topics,
    questions,
    importantQuestions,
    quickNotes
  };
})();
