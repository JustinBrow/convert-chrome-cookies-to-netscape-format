let output = `# Netscape HTTP Cookie File
# http://www.netscape.com/newsref/std/cookie_spec.html
# This file grants access to your YouTube account. Don't share it with anyone!\n`;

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
