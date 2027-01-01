import {cp,mkdir,rm} from 'node:fs/promises';
await rm('out',{recursive:true,force:true});
await mkdir('out',{recursive:true});
await cp('site','out',{recursive:true});
