export async function handler(event) {
  const range = event.queryStringParameters.range || "";
  const targetBase = "https://script.google.com/macros/s/AKfycbzeTsA7A0rYfNgCnJc7IlY7b78bHcNPWNEbG63ZzX9znGZUa9XrfANFKC3AtOIvS-Uy/exec";
  const target = range ? `${targetBase}?range=${encodeURIComponent(range)}` : targetBase;

  const resp = await fetch(target);
  const body = await resp.text();

  return {
    statusCode: resp.status,
    headers: { "Content-Type": "text/html; charset=utf-8" },
    body
  };
}
