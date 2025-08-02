export default async function handler(req, res) {
  if (req.method === 'POST') {
    const from = req.body.From || 'User';
    const message = req.body.Body || '';

    console.log(`Received message from ${from}: ${message}`);

    const twimlResponse = `
      <Response>
        <Message>Thanks for messaging RapidEx! We'll reply shortly.</Message>
      </Response>
    `;

    res.setHeader('Content-Type', 'text/xml');
    res.status(200).send(twimlResponse);
  } else {
    res.status(405).send('Method Not Allowed');
  }
}
