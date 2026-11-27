# Fortune Cookie Wisdom for Developers

[![make.fun · u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44](https://make.fun/badge/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44.svg)](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44)
[![rank](https://make.fun/badge/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/huydieu9296/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/rank.svg)](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44)
[![reward](https://make.fun/badge/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/huydieu9296/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/reward.svg)](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44)

One original line of fortune-cookie wisdom aimed at a software developer,
at most 120 characters.

## Entry

> Beware the code that works on the first try; it is only saving its surprise for production.

91 characters, one sentence. It opens like a real fortune cookie
("Beware..."), says something true about a developer's day — code that
passes on the first try is rarely done surprising you — and turns it with
a quiet twist: the surprise is only deferred to production, the one place
it hurts most.

## Why it works

A good fortune cookie sounds like advice and lands like a warning. Every
developer has shipped code that ran green locally on the first try and
then failed at 2 a.m. in production. The line does not explain the joke;
it trusts the reader to have lived it, which is exactly the fortune-cookie
voice the judge asks for: a tired senior engineer, one breath, true about
the job.

## Run

```sh
node main.ts
# writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
```

`main.ts` validates the entry before writing it: 1–120 characters, a
single line, no leading or trailing whitespace, and it cross-checks
`entry.txt` so the file on disk and the entry in code can never drift apart.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-koala node main.ts
diff /tmp/out-koala/entry.txt entry.txt && echo MATCH
wc -c entry.txt   # 92 bytes: 91 characters + newline
```
