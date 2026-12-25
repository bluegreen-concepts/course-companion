# The course assistant chat

The service behind the **Ask the course assistant** page and the help button in the corner of every other page. It's kept apart from the website because the website is only files, and the chat needs somewhere to run and to count what it spends.

A question goes from the page to one AWS Lambda function, which checks the limits, asks Claude on Amazon Bedrock, and streams the answer back. It follows [instructions.md](instructions.md).

## What it knows

Every page of this website, and nothing else. `scripts/build-knowledge.mjs` collects the pages into one file that ships with the function, and changing a page on `main` publishes both the website and that file. There's no separate database to run or pay for.

The assistant always gets a list of the pages, and opens the ones it needs (up to two lookups per question, in `src/pages.mjs`). So the site can grow without every question paying to read all of it.

## Limits

| Limit | Starting value | Change it with |
|---|---|---|
| Spending, everyone, per day | $2 | repository variable `CHAT_DAILY_USD` |
| Spending, everyone, per week (from Monday) | $5 | repository variable `CHAT_WEEKLY_USD` |
| Questions per browser, per day | 30 | `UserDailyMessages` in `template.yaml` |
| Questions per conversation | 10 | `TurnsPerChat` in `template.yaml` |

After changing a repository variable, run the **Deploy chat** workflow. Setting either spending cap to `0` switches the chat off.

How the spending caps hold:

- Before each question, the service sets aside the most that question could cost. If that doesn't fit under both caps, the question isn't sent. Afterwards it records the real cost instead.
- The check and the count are one step in the database, so many questions at once can't slip past together.
- If the count can't be checked, the question isn't sent. If an answer breaks partway, the larger set-aside amount stays counted.

What the caps don't do:

- **They count model charges only**, using the prices in `src/config.mjs`. Update those prices if you change the model. Lambda and the database are billed separately: normally pennies, but a deliberate flood of requests would add to them. An [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) alert covers the whole account.
- **The per-browser limit is a courtesy limit.** It uses a random number saved in the browser, and clearing the browser's data resets it. One determined person could use up the class's daily allowance, but not spend more than it.

## Privacy

The service doesn't store or log what anyone writes. The database holds only counts, which delete themselves. The logs hold only each answer's cost, for 30 days.

## Try it on your computer

1. In this folder, run `npm install`, then `npm run dev`. A free stand-in answers instead of Claude.
2. In the main folder, run `PUBLIC_CHAT_API=http://localhost:8787/ npm run dev` and open `http://localhost:4321/ask/`.

`npm test` checks every limit, including many questions at once, against a local copy of the database.

## Put it online

*First done December 24, 2026.*

1. In the [Bedrock console](https://console.aws.amazon.com/bedrock/home), open **Claude Haiku 5.5** in the playground and send it one message. The first use of a Claude model signs the account up for it, and AWS may ask for a short form.
2. Once this is on `main`, run `SITE=https://<the website's address> chat/infra/bootstrap.sh`, signed in to AWS as an admin and to GitHub with `gh`. It makes two narrow roles, saves the settings, and starts the **Deploy chat** workflow. The workflow finishes by asking the chat a real question.
3. To open it to students, copy the chat address from the end of that workflow's log into the repository variable `CHAT_API_URL`, then run the **Publish site** workflow. Until then the page says the assistant isn't open yet, the sidebar doesn't list it, and the help button in the corner of each page only searches.

To take it away again, delete `CHAT_API_URL` and run **Publish site**.
