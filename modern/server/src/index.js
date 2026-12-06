import app from "./app.js";

const port = Number(process.env.PORT || 4000);
app.listen(port, () => process.stdout.write(`SystemX CRM API listening on :${port}\n`));
