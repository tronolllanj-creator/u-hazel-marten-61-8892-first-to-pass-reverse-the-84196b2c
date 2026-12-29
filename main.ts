const fs = require('fs');

function reverseLines(buf) {
  const starts = [];
  const ends = [];
  let cur = 0;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 0x0A) {
      starts.push(cur);
      ends.push(i);
      cur = i + 1;
    }
  }
  if (cur < buf.length) {
    starts.push(cur);
    ends.push(buf.length);
  }
  if (starts.length === 0) {
    return Buffer.alloc(0);
  }
  const size = buf.length && buf[buf.length - 1] === 10 ? buf.length : buf.length + 1;
  const out = Buffer.alloc(size);
  let pos = 0;
  for (let idx = starts.length - 1; idx >= 0; idx--) {
    buf.copy(out, pos, starts[idx], ends[idx]);
    pos += ends[idx] - starts[idx];
    out[pos] = 10;
    pos++;
  }
  return out;
}

const list = fs.readdirSync('/input');
let inName = list.length ? list[0] : '';
const data = inName ? fs.readFileSync('/input/' + inName) : Buffer.alloc(0);
const result = reverseLines(data);
const outName = inName.length >= 2 ? inName.slice(0, -2) + 'out' : inName;
fs.writeFileSync('/output/' + outName, result);
