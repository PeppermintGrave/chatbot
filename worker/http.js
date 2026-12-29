export const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Expose-Headers": "X-Reply",
};
export const text = (message, status) => new Response(message, { status, headers: cors });
