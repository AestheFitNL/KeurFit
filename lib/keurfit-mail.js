const LOGO_URL = "https://keurfit.nl/keurfit-logo-v3.png";
const LOGO_CID = "keurfit-logo-v3@keurfit.nl";

let logoCache = null;

async function getLogo() {
  if (logoCache) return logoCache;

  try {
    const response = await fetch(LOGO_URL, {
      signal: AbortSignal.timeout(4000),
    });

    if (
      !response.ok ||
      !response.headers.get("content-type")?.includes("image/png")
    ) return null;

    const content = Buffer.from(await response.arrayBuffer());

    if (!content.length || content.length > 1024 * 1024) {
      return null;
    }

    logoCache = content;
    return content;
  } catch {
    return null;
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function unwrapKnownCard(html) {
  const opening = html.match(
    /^\s*<div\s+style="([^"]*)"[^>]*>/i
  );

  if (
    !opening ||
    !/max-width\s*:\s*(560|580)px|background\s*:\s*#f8f6f0/i.test(
      opening[1]
    )
  ) return html;

  const tags = [
    ...html.matchAll(/<\/?div\b[^>]*>/gi)
  ];

  let depth = 0;

  for (const tag of tags) {
    depth += /^<\//.test(tag[0]) ? -1 : 1;

    if (depth === 0) {
      const end = tag.index + tag[0].length;

      if (html.slice(end).trim()) return html;

      return html
        .slice(opening[0].length, tag.index)
        .trim();
    }
  }

  return html;
}

function mailHtml(options, logoSrc) {
  let body =
    typeof options.html === "string" &&
    options.html.trim()
      ? options.html
      : `<p style="padding:24px;line-height:1.75">
          ${escapeHtml(options.text).replace(/\r?\n/g, "<br>")}
        </p>`;

  const bodyMatch = body.match(
    /<body\b[^>]*>([\s\S]*?)<\/body>/i
  );

  if (bodyMatch) body = bodyMatch[1];

  body = body.replace(
    /<div\b[^>]*>\s*KeurFit\s*<\/div>/i,
    ""
  );

  body = unwrapKnownCard(
    unwrapKnownCard(body)
  );

  body = body.replace(
    /\bstyle="([^"]*)"/gi,
    (_, style) =>
      `style="${style
        .replace(
          /#f1f5f1|#edf3ee|#f5f7f5|#f8f6f0/gi,
          "#faf7ef"
        )
        .replace(
          /#e1e9e3|#dce5df/gi,
          "#e5dac4"
        )
        .replace(/#183a30/gi, "#012824")}"`
  );

  body = body.replace(
    /<a\b[^>]*>/gi,
    (tag) =>
      tag.replace(
        /\bstyle="([^"]*)"/i,
        (_, style) => {
          if (
            !/background(?:-color)?\s*:\s*#012824\s*;/i.test(
              style
            )
          ) {
            return `style="${style}"`;
          }

          return `style="${style
            .replace(
              /(background(?:-color)?\s*:\s*)#012824/gi,
              "$1#d9aa47"
            )
            .replace(
              /(^|;)\s*color\s*:\s*#(?:ffffff|fff)\s*;/gi,
              "$1color:#012824;"
            )}"`;
        }
      )
  );

  return `
<!doctype html>
<html lang="nl">

<head>
  <meta charset="utf-8">
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1"
  >
</head>

<body style="
  margin:0;
  padding:0;
  background:#f4f1e9;
  font-family:Arial,Helvetica,sans-serif;
  color:#173b33;
  -webkit-text-size-adjust:100%;
">

<table
  role="presentation"
  width="100%"
  cellspacing="0"
  cellpadding="0"
  border="0"
  bgcolor="#f4f1e9"
>

<tr>

<td align="center" style="padding:24px 12px;">

<!--[if mso]>
<table role="presentation" width="580" cellspacing="0" cellpadding="0" border="0">
<tr><td>
<![endif]-->

<table
  role="presentation"
  width="100%"
  cellspacing="0"
  cellpadding="0"
  border="0"
  style="
    max-width:580px;
    background:#ffffff;
    border:1px solid #e5dac4;
    border-radius:12px;
    overflow:hidden;
  "
>

<tr>

<td
  align="center"
  bgcolor="#012824"
  style="
    background:#012824;
    padding:0 12px;
    border-bottom:3px solid #d7a338;
    border-radius:11px 11px 0 0;
  "
>

<img
  src="${logoSrc}"
  alt="KeurFit – Medische Keuringen"
  width="280"
  style="
    display:block;
    width:280px;
    max-width:100%;
    height:auto;
    margin:0 auto;
    border:0;
    color:#e3b657;
    font-size:20px;
    line-height:28px;
  "
>

</td>

</tr>

<tr>

<td style="
  font-size:16px;
  line-height:1.7;
  color:#173b33;
">

${body}

</td>

</tr>

<tr>

<td
  align="center"
  bgcolor="#012824"
  style="
    background:#012824;
    color:#e8ddc8;
    padding:22px 14px;
    border-top:1px solid #d7a338;
    border-radius:0 0 11px 11px;
    font-size:13px;
    line-height:1.8;
  "
>

<a
  href="https://keurfit.nl/"
  style="
    color:#e8bc63;
    font-weight:bold;
    text-decoration:none;
  "
>
  keurfit.nl
</a>

&nbsp;|&nbsp;

<a
  href="mailto:info@keurfit.nl"
  style="
    color:#e8bc63;
    text-decoration:none;
  "
>
  info@keurfit.nl
</a>

<br>

KeurFit is onderdeel van AestheFit.

</td>

</tr>

</table>

<!--[if mso]>
</td></tr></table>
<![endif]-->

</td>

</tr>

</table>

</body>

</html>`;
}

export async function sendKeurFitMail(
  transporter,
  options
) {
  const logo = await getLogo();

  const attachments = [
    ...(options.attachments || [])
  ];

  if (logo) {
    attachments.push({
      filename: "keurfit-logo-v3.png",
      content: logo,
      contentType: "image/png",
      contentDisposition: "inline",
      cid: LOGO_CID,
    });
  }

  return transporter.sendMail({
    ...options,

    html: mailHtml(
      options,
      logo ? `cid:${LOGO_CID}` : LOGO_URL
    ),

    attachments,
  });
}
