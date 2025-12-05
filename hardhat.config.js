/** @type import('hardhat/config').HardhatUserConfig */
var secret = require("./secret");
require("@nomiclabs/hardhat-ethers");
require('@nomiclabs/hardhat-etherscan');
require('hardhat-deploy');

module.exports = {
  etherscan: {
    apiKey: {
      bsc: secret.API_KEY,
      mainnet: secret.ETHER_SCAN_API_KEY,
      sepolia: secret.ETHER_SCAN_API_KEY,
    },
  },
  networks: {
    sepolia: {
        // truffle deploy --network sepolia
        url: `https://ethereum-sepolia-rpc.publicnode.com`,
        accounts: [secret.MMENOMIC],
        verify: {
          etherscan: {
            apiUrl: 'https://sepolia.etherscan.io'
          }
        }
    },
    mainnet: {
      // truffle deploy --network mainnet
      url: `https://ethereum-rpc.publicnode.com`,
      accounts: [secret.MMENOMIC],
      verify: {
        etherscan: {
          apiUrl: 'https://etherscan.io'
        }
      }
    },
  },
  solidity: {
    version: "0.8.25",
    settings: {
      optimizer: {
        enabled: true,
        runs: 1000000
      },
      metadata: {
        useLiteralContent: true
      }
    }
  }
};