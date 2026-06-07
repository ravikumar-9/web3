import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { mainnet,sepolia } from "viem/chains";

export const config=getDefaultConfig({
    appName:"BestCity",
    projectId:"dfksdf",
    chains:[sepolia,mainnet],
    ssr:false
})