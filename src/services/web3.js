import { ethers } from 'ethers';

class Web3Service {
    constructor() {
        this.provider = null;
        this.signer = null;
        this.account = null;
        
        // Contract addresses (from deployed contracts)
        this.contracts = {
            carbonCredit: '0x8d7d94C2AaE8E94ba2dD8cf3A7C5AA36A71B1cda',
            marketplace: '0xMarketplaceAddress', // Update with actual address
            usdt: '0xUSDTAddress' // Mock USDT for testnet
        };
        
        // Contract ABIs (minimal required functions)
        this.abis = {
            carbonCredit: [
                'function balanceOf(address owner) view returns (uint256)',
                'function transfer(address to, uint256 amount) returns (bool)',
                'function approve(address spender, uint256 amount) returns (bool)',
                'function allowance(address owner, address spender) view returns (uint256)'
            ],
            usdt: [
                'function balanceOf(address owner) view returns (uint256)',
                'function transfer(address to, uint256 amount) returns (bool)',
                'function approve(address spender, uint256 amount) returns (bool)',
                'function allowance(address owner, address spender) view returns (uint256)'
            ],
            marketplace: [
                'function listCredits(uint256 amount, uint256 pricePerCredit)',
                'function buyCredits(uint256 listingId, uint256 amount)',
                'function getActiveListing(uint256 listingId) view returns (tuple(address seller, uint256 amount, uint256 pricePerCredit, bool active))'
            ]
        };
    }

    async connectWallet() {
        if (typeof window.ethereum !== 'undefined') {
            try {
                // Single wallet selection popup
                await window.ethereum.request({ 
                    method: 'wallet_requestPermissions',
                    params: [{ eth_accounts: {} }]
                });
                
                this.provider = new ethers.BrowserProvider(window.ethereum);
                this.signer = await this.provider.getSigner();
                this.account = await this.signer.getAddress();
                
                // Switch to Amoy network
                await this.switchToAmoy();
                
                return {
                    success: true,
                    account: this.account
                };
            } catch (error) {
                return {
                    success: false,
                    error: error.message
                };
            }
        } else {
            return {
                success: false,
                error: 'MetaMask not installed'
            };
        }
    }

    async switchToAmoy() {
        try {
            await window.ethereum.request({
                method: 'wallet_switchEthereumChain',
                params: [{ chainId: '0x13882' }], // 80002 in hex
            });
        } catch (switchError) {
            // Network not added, add it
            if (switchError.code === 4902) {
                await window.ethereum.request({
                    method: 'wallet_addEthereumChain',
                    params: [{
                        chainId: '0x13882',
                        chainName: 'Polygon Amoy Testnet',
                        nativeCurrency: {
                            name: 'POL',
                            symbol: 'POL',
                            decimals: 18
                        },
                        rpcUrls: ['https://rpc-amoy.polygon.technology/'],
                        blockExplorerUrls: ['https://amoy.polygonscan.com/']
                    }]
                });
            }
        }
    }

    isConnected() {
        return this.account !== null;
    }

    getAccount() {
        return this.account;
    }

    async disconnect() {
        // Complete reset
        this.provider = null;
        this.signer = null;
        this.account = null;
    }

    // Get contract instance
    getContract(contractName) {
        if (!this.provider || !this.signer) return null;
        return new ethers.Contract(
            this.contracts[contractName],
            this.abis[contractName],
            this.signer
        );
    }

    // Check BCC balance
    async getBCCBalance(address = null) {
        try {
            const contract = this.getContract('carbonCredit');
            if (!contract) return '0';
            
            const userAddress = address || this.account;
            const balance = await contract.balanceOf(userAddress);
            return ethers.formatUnits(balance, 0); // BCC has 0 decimals
        } catch (error) {
            console.error('Error getting BCC balance:', error);
            return '0';
        }
    }

    // Check USDT balance
    async getUSDTBalance(address = null) {
        try {
            const contract = this.getContract('usdt');
            if (!contract) return '0';
            
            const userAddress = address || this.account;
            const balance = await contract.balanceOf(userAddress);
            return ethers.formatUnits(balance, 6); // USDT has 6 decimals
        } catch (error) {
            console.error('Error getting USDT balance:', error);
            return '0';
        }
    }

    // Buy credits from marketplace
    async buyCredits(listingId, amount, totalPrice) {
        try {
            // First approve USDT spending
            const usdtContract = this.getContract('usdt');
            const marketplaceContract = this.getContract('marketplace');
            
            if (!usdtContract || !marketplaceContract) {
                throw new Error('Contracts not available');
            }
            
            const totalPriceWei = ethers.parseUnits(totalPrice.toString(), 6);
            
            // Approve USDT spending
            const approveTx = await usdtContract.approve(this.contracts.marketplace, totalPriceWei);
            await approveTx.wait();
            
            // Buy credits
            const amountWei = ethers.parseUnits(amount.toString(), 0);
            const buyTx = await marketplaceContract.buyCredits(listingId, amountWei);
            await buyTx.wait();
            
            return buyTx.hash;
        } catch (error) {
            console.error('Error buying credits:', error);
            throw error;
        }
    }
}

export default new Web3Service();