export default async function handler(req, res) {

  try {

    const endpoint = req.query.endpoint;

    if (!endpoint) {
      return res.status(400).json({
        error: "Missing endpoint"
      });
    }

    const todoistResponse = await fetch(
      `https://api.todoist.com/${endpoint}`,
      {
        method: req.method,

        headers: {
          "Authorization": `Bearer ${process.env.TODOIST_TOKEN}`,
          "Content-Type": "application/json"
        },

        body:
          req.method !== "GET"
            ? JSON.stringify(req.body)
            : undefined
      }
    );

    const text = await todoistResponse.text();

    res.status(todoistResponse.status).send(text);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
}