'use client';

import WormholeConnect, {
  type WormholeConnectConfig,
} from '@wormhole-foundation/wormhole-connect';
import { nttRoutes } from '@wormhole-foundation/wormhole-connect/ntt';

const WHT29_SEPOLIA_ICON =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36'><circle cx='18' cy='18' r='18' fill='%234A90E2'/><text x='50%25' y='55%25' text-anchor='middle' fill='white' font-family='Arial' font-size='10' font-weight='bold'>WHT29</text></svg>";

const WHT29_XRPLEVM_ICON =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36'><circle cx='18' cy='18' r='18' fill='%23E24A90'/><text x='50%25' y='55%25' text-anchor='middle' fill='white' font-family='Arial' font-size='10' font-weight='bold'>WHT29</text></svg>";

const config: WormholeConnectConfig = {
  network: 'Testnet',

  chains: ['Sepolia', 'XRPLEVM'],

  routes: [
    ...nttRoutes({
      tokens: {
        WHT29_NTT: [
          {
            chain: 'Sepolia',
            manager: '0xbf2682fc69ffd696642e1fe2bb5ae26375b34b56',
            token: '0xcf6aced798e753fa16d6cf924d6fcc088257a22c',
            transceiver: [
              {
                address: '0x2951e49d200069957824ef107bf6a6cddcca287b',
                type: 'wormhole',
              },
            ],
          },
          {
            chain: 'XRPLEVM',
            manager: '0xf582efb3a12d7ecc67d334522ab61a4d60c39503',
            token: '0xcf6aced798e753fa16d6cf924d6fcc088257a22c',
            transceiver: [
              {
                address: '0x0fe33b114455c4f9ea74bc2f5afd0e2fa5444d77',
                type: 'wormhole',
              },
            ],
          },
        ],
      },
    }),
  ],

  tokensConfig: {
    WHT29_SEPOLIA: {
      symbol: 'WHT29',
      tokenId: {
        chain: 'Sepolia',
        address: '0xcf6aced798e753fa16d6cf924d6fcc088257a22c',
      },
      icon: WHT29_SEPOLIA_ICON,
      decimals: 18,
    },
    WHT29_XRPLEVM: {
      symbol: 'WHT29',
      tokenId: {
        chain: 'XRPLEVM',
        address: '0xcf6aced798e753fa16d6cf924d6fcc088257a22c',
      },
      icon: WHT29_XRPLEVM_ICON,
      decimals: 18,
    },
  },
};

export default function ConnectClient() {
  return <WormholeConnect config={config} />;
}
