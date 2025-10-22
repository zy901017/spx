export default function handler(req, res) {
  res.status(200).json({
    status: 'ok',
    message: 'API proxy server is running'
  });
}

