import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";

// import * as dotenv from "dotenv";
// dotenv.config();

require("dotenv").config();

const { LISK_URL, PRIVATE_KEY, ARC_URL, LISK_SCAN_API_KEY } = process.env;

const config: HardhatUserConfig = {
  solidity: "0.8.28",

  networks: {
    "lisk-sepolia": {
      url: `${LISK_URL}`,
      accounts: [`0x${PRIVATE_KEY}`],
    },

    arc: {
      url: `${ARC_URL}`,
      accounts: [`0x${PRIVATE_KEY}`],
    },
  },
};

export default config;
