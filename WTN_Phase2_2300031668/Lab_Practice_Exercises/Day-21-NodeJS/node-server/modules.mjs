import {writeFile,readFile} from 'node:fs/promises';import {createReadStream} from 'node:fs';import {pipeline} from 'node:stream/promises';import {Writable} from 'node:stream';
const file=new URL('./sample-output.txt',import.meta.url);let buffer=Buffer.from('WTN Node lab','utf8');console.log('Buffer bytes:',buffer.length);
await writeFile(file,buffer);console.log('File:',await readFile(file,'utf8'));await pipeline(createReadStream(file),new Writable({write(chunk,encoding,done){console.log('Stream:',chunk.toString());done()}}));
