import { ethers } from 'ethers';

class Web3Service {
    constructor() {
        this.provider = null;
        this.signer = null;
        this.account = null;
        
        // Contract addresses from environment or fallback
        this.contracts = {
            carbonCredit: import.meta.env?.VITE_CARBON_CREDIT_CONTRACT || '0x8d7d94C2AaE8E94ba2dD8cf3A7C5AA36A71B1cda',
            marketplace: import.meta.env?.VITE_MARKETPLACE_CONTRACT || '0xB87122470c65bb96c0F4019a1ed367efDC8bC313',
            usdc: import.meta.env?.VITE_USDC_CONTRACT || '0x41E94Eb019C0762f9Bfcf9Fb1E58725BfB0e7582'
        };
        
        // Contract ABIs
        this.abis = {
            carbonCredit: [
                'function balanceOf(address owner) view returns (uint256)',
                'function transfer(address to, uint256 amount) returns (bool)',
                'function approve(address spender, uint256 amount) returns (bool)',
                'function allowance(address owner, address spender) view returns (uint256)'
            ],
            usdc: [
                'function balanceOf(address owner) view returns (uint256)',
                'function transfer(address to, uint256 amount) returns (bool)',
                'function approve(address spender, uint256 amount) returns (bool)',
                'function allowance(address owner, address spender) view returns (uint256)'
            ],
            marketplace: [
                'function listCredit(uint256 _creditAmount, uint256 _polPrice, uint256 _usdcPrice)',
                'function buyWithUSDC(uint256 _listingId)',
                'function buyWithPOL(uint256 _listingId) payable',
                'function getActiveListing(uint256 _listingId) view returns (tuple(uint256 id, address seller, uint256 creditAmount, uint256 polPrice, uint256 usdcPrice, bool active, uint256 createdAt))',
                'function nextListingId() view returns (uint256)'
            ]
        };
    }

    async connectWallet() {
        if (typeof window.ethereum !== 'undefined') {
            try {
                await window.ethereum.request({ 
                    method: 'wallet_requestPermissions',
                    params: [{ eth_accounts: {} }]
                });
                
                this.provider = new ethers.BrowserProvider(window.ethereum);
                this.signer = await this.provider.getSigner();
                this.account = await this.signer.getAddress();
                
                try {
                    await this.switchToAmoy();
                } catch (switchError) {
                    console.error('Network switch failed:', switchError);
                    throw new Error('Failed to switch to Amoy network');
                }
                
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
                params: [{ chainId: '0x13882' }],
            });
        } catch (switchError) {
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
            } else if (switchError.code === 4001) {
                throw new Error('User rejected network switch');
            } else {
                throw switchError;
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
        this.provider = null;
        this.signer = null;
        this.account = null;
    }

    async reinitialize() {
        if (typeof window.ethereum !== 'undefined') {
            try {
                const accounts = await window.ethereum.request({ method: 'eth_accounts' });
                if (accounts.length > 0) {
                    this.provider = new ethers.BrowserProvider(window.ethereum);
                    this.signer = await this.provider.getSigner();
                    this.account = accounts[0];
                    return true;
                }
            } catch (error) {
                console.error('Reinitialize error:', encodeURIComponent(error.message));
                return false;
            }
        }
        return false;
    }

    getContract(contractName) {
        if (!this.provider || !this.signer) return null;
        return new ethers.Contract(
            this.contracts[contractName],
            this.abis[contractName],
            this.signer
        );
    }

    async getBCCBalance(address = null) {
        try {
            const contract = this.getContract('carbonCredit');
            if (!contract) return '0';
            
            const userAddress = address || this.account;
            if (!userAddress) {
                console.warn('No address provided for BCC balance check');
                return '0';
            }
            
            const balance = await contract.balanceOf(userAddress);
            return ethers.formatUnits(balance, 0);
        } catch (error) {
            console.error('BCC balance error:', encodeURIComponent(error.message));
            return '0';
        }
    }

    async getUSDCBalance(address = null) {
        try {
            const contract = this.getContract('usdc');
            if (!contract) return '0';
            
            const userAddress = address || this.account;
            if (!userAddress) {
                console.warn('No address provided for USDC balance check');
                return '0';
            }
            
            const balance = await contract.balanceOf(userAddress);
            return ethers.formatUnits(balance, 6);
        } catch (error) {
            console.error('USDC balance error:', encodeURIComponent(error.message));
            return '0';
        }
    }

    async listCreditsOnContract(creditAmount, polPrice, usdcPrice) {
        try {
            if (!this.provider || !this.signer || !this.account) {
                const reinitialized = await this.reinitialize();
                if (!reinitialized) {
                    throw new Error('Wallet not connected');
                }
            }
            
            const marketplaceContract = this.getContract('marketplace');
            const carbonCreditContract = this.getContract('carbonCredit');
            
            if (!marketplaceContract || !carbonCreditContract) {
                throw new Error('Contracts not available');
            }
            
            // First approve carbon credits to marketplace
            const approveTx = await carbonCreditContract.approve(this.contracts.marketplace, creditAmount);
            await approveTx.wait();
            
            // Convert prices to proper units
            const polPriceWei = ethers.parseEther(polPrice.toString());
            const usdcPriceWei = ethers.parseUnits(usdcPrice.toString(), 6);
            
            // Then list credits and get listing ID from event
            const listTx = await marketplaceContract.listCredit(creditAmount, polPriceWei, usdcPriceWei);
            const receipt = await listTx.wait();
            
            // Get listing ID from event logs
            let contractListingId = null;
            
            for (const log of receipt.logs) {
                try {
                    const parsed = marketplaceContract.interface.parseLog(log);
                    if (parsed.name === 'CreditListed') {
                        contractListingId = parsed.args.listingId.toString();
                        console.log('Found CreditListed event with ID:', contractListingId);
                        break;
                    }
                } catch (error) {
                    // Skip logs that can't be parsed
                    continue;
                }
            }
            
            if (!contractListingId) {
                // If no event found, get next listing ID from contract
                const nextId = await marketplaceContract.nextListingId();
                contractListingId = (Number(nextId) - 1).toString(); // Previous ID was the one just created
                console.log('No event found, using calculated ID:', contractListingId);
            }
            
            return {
                txHash: listTx.hash,
                contractListingId: contractListingId
            };
        } catch (error) {
            console.error('List credits error:', encodeURIComponent(error.message));
            throw error;
        }
    }

    async buyCredits(listingId, amount, totalPrice) {
        try {
            console.log('Processing purchase for listing:', encodeURIComponent(listingId.toString()));
            
            if (!this.provider || !this.signer || !this.account) {
                console.log('Wallet not initialized, attempting to reinitialize...');
                const reinitialized = await this.reinitialize();
                if (!reinitialized) {
                    throw new Error('Wallet not connected. Please connect your wallet first.');
                }
            }
            
            const usdcContract = this.getContract('usdc');
            const marketplaceContract = this.getContract('marketplace');
            
            if (!usdcContract || !marketplaceContract) {
                throw new Error('Failed to initialize contracts. Please try reconnecting your wallet.');
            }
            
            // Check USDC balance first
            const usdcBalance = await this.getUSDCBalance();
            console.log('USDC Balance:', usdcBalance, 'Required:', totalPrice);
            
            if (parseFloat(usdcBalance) < totalPrice) {
                throw new Error(`Insufficient USDC balance. You have ${usdcBalance} USDC but need ${totalPrice} USDC. Please get test USDC from a faucet or DEX on Polygon Amoy testnet.`);
            }
            
            // Fix floating point precision issues
            const fixedPrice = Number(totalPrice).toFixed(6);
            const totalPriceWei = ethers.parseUnits(fixedPrice, 6);
            
            // Step 1: Approve USDC spending
            console.log('Approving USDC spending...');
            const approveTx = await usdcContract.approve(this.contracts.marketplace, totalPriceWei);
            await approveTx.wait();
            console.log('USDC approved');
            
            // Step 2: Get contract listing ID from database listing
            let contractListingId;
            try {
                const response = await fetch(`http://localhost:5000/api/marketplace/listings`);
                const data = await response.json();
                const dbListing = data.listings.find(l => l._id === listingId);
                
                if (dbListing?.contractListingId) {
                    contractListingId = dbListing.contractListingId;
                } else {
                    // If no contractListingId, this listing was never deployed to blockchain
                    throw new Error('This listing has not been deployed to the blockchain yet. Please contact the seller to deploy it first.');
                }
            } catch (error) {
                if (error.message.includes('blockchain')) {
                    throw error;
                }
                throw new Error('Failed to fetch listing information. Please try again.');
            }
            
            // Step 3: Check if listing exists on blockchain, if not deploy it first
            let listing;
            try {
                listing = await marketplaceContract.getActiveListing(contractListingId);
                console.log('Found blockchain listing:', listing);
            } catch (error) {
                console.log('Listing not found on blockchain, need to deploy first');
                throw new Error(`This listing (#${contractListingId}) needs to be deployed to blockchain first. Please contact the seller to deploy it.`);
            }
            
            if (!listing.active) {
                throw new Error(`Listing ${contractListingId} is not active. It may have been sold or cancelled.`);
            }
            
            if (listing.usdcPrice === 0 || listing.usdcPrice === '0') {
                throw new Error('USDC payment not accepted for this listing');
            }
            
            console.log('Buying credits with USDC...');
            const buyTx = await marketplaceContract.buyWithUSDC(contractListingId);
            await buyTx.wait();
            console.log('Blockchain transaction completed successfully');
            
            // Step 4: Update database after successful blockchain transaction
            const response = await fetch('http://localhost:5000/api/marketplace/purchase', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({
                    listingId: listingId,
                    amount: amount,
                    buyerId: JSON.parse(localStorage.getItem('user')).id
                })
            });
            
            if (!response.ok) {
                const errorData = await response.json();
                console.error('Database update failed:', errorData);
                throw new Error(`Database update failed: ${errorData.error || 'Unknown error'}`);
            }
            
            return buyTx.hash;
        } catch (error) {
            console.error('Buy credits error:', encodeURIComponent(error.message));
            throw error;
        }
    }
}

export default new Web3Service();