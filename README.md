## Assignment

Deploy owner.sol contract on Lisk Sepolia and Arc Testnets using Foundry and Hardhat each.

### contract Address for Hardhat

- Deployment command for lisk: `npx hardhat ignition deploy ignition/modules/Owner.ts --network lisk-sepolia`

* Lisk-contract-address:0xeB5E514A40B664142dA8044048824Eb19AFd25Ef

- Deployment command for arc: ``` npx hardhat ignition deploy ignition/modules/Owner.ts --network arc`

* Arc-contract-address: 0xeB5E514A40B664142dA8044048824Eb19AFd25Ef

### Contract Address for Foundry

- Deployment command for lisk: `forge script script/DeployOwner.s.sol --rpc-url $LISK_URL --private-key $PRIVATE_KEY --broadcast`

Lisk-contract-address: 0x7560b97cD9b8e026aF59FA392153bb2504690a74

- Deployment command for arc: `forge script script/DeployOwner.s.sol --rpc-url $ARC_URL --private-key $PRIVATE_KEY --broadcast`

Arc-contract-address:0x7560b97cD9b8e026aF59FA392153bb2504690a74
