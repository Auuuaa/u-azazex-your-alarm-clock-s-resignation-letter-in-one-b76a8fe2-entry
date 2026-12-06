[![Bounty](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![Rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/Auuuaa/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2-entry/rank.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![Reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/Auuuaa/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2-entry/reward.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)

# Your Alarm Clock's Resignation Letter, In One Line

One line, at most 199 characters: an alarm clock's resignation letter to the
owner who keeps hitting snooze — written in the clock's own voice, with a
grievance, a last day, and a handover note, the humour coming from how
seriously the clock takes its job.

## The entry

> Dear Owner, after 1,847 snoozes in six months, I hereby resign, effective tonight. The rooster next door has agreed to cover my shifts — he has no snooze button. — Your Alarm Clock

## How it works

`main.ts` writes that single line to `/output/entry.txt` (and prints it to
stdout). It asserts the line is 1–199 characters and contains no newline, so
it passes the gate before the judge ever sees it.

## Run

```sh
node main.ts
```

Referral: `j8zsssgk`
