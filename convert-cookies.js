let output = `# Netscape HTTP Cookie File
# This file can grant access to your account. Don't share it with anyone!
# https://en.wikipedia.org/wiki/HTTP_cookie#Cookie_theft_and_session_hijacking\n`;

const content = await Deno.readTextFile(Deno.args[0]);
const cookies = content.split('\n');
for (const cookie of cookies) {
   let [name, value, domain, path, expiration, /* size */, httpOnly] = cookie.split('\t');
   if (!name)
      continue;
   if (domain.charAt(0) !== '.')
      domain = '.' + domain;
   httpOnly = httpOnly === '✓' ? 'TRUE' : 'FALSE'
   if (expiration === 'Session')
      expiration = new Date(Date.now() + 86400 * 1000);
   expiration = Math.trunc(new Date(expiration).getTime() / 1000);
   output += [domain, 'TRUE', path, httpOnly, expiration, name, value].join('\t') + '\n';
}

await Deno.writeTextFile(Deno.args[0], output);
