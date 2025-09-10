import { create } from 'ipfs-http-client';

export default (ctx, inject) => {
  const projectId = '25LwpdCWnYj1Q2xC53nsvyRiudo';
  const projectSecret = 'b6d4ac6753c5b82b7b70e59d4f54d908';
  const auth = 'Basic ' + Buffer.from(projectId + ':' + projectSecret).toString('base64');

  const ipfs = create({
    host: 'ipfs.infura.io',
    port: 5001,
    protocol: 'https',
    headers: {
      Authorization: auth,
    },
  });

  ipfs.getLink = (hash) => {
    return `https://cloudflare-ipfs.com/ipfs/${hash}`;
  };
  ctx.$ipfs = ipfs;
  inject('ipfs', ipfs);
};
