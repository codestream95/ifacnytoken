import WalletConnectProvider from "@walletconnect/web3-provider";
export const provider = new WalletConnectProvider({
  // infuraId: "8570afa4d18b4c5d9cb3a629b08de069",
  rpc: {
    56: "https://bsc-dataseed.binance.org/",
  },
  chainId: 56,
  network: "binance",
  qrcode: true,
  qrcodeModalOptions: {
    mobileLinks: [
      "rainbow",
      "metamask",
      "argent",
      "trust",
      "imtoken",
      "pillar",
    ],
  },
});
