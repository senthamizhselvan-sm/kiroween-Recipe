import { useMemo } from 'react';
import { useWallet } from '../context/WalletContext';
import { 
  getIngredientNFTContract, 
  getRecipeNFTContract, 
  getPantryRegistryContract 
} from '../utils/contracts';

export function useContract() {
  const { signer, provider } = useWallet();

  const ingredientNFT = useMemo(() => {
    if (!signer && !provider) return null;
    return getIngredientNFTContract(signer || provider);
  }, [signer, provider]);

  const recipeNFT = useMemo(() => {
    if (!signer && !provider) return null;
    return getRecipeNFTContract(signer || provider);
  }, [signer, provider]);

  const pantryRegistry = useMemo(() => {
    if (!signer && !provider) return null;
    return getPantryRegistryContract(signer || provider);
  }, [signer, provider]);

  return {
    ingredientNFT,
    recipeNFT,
    pantryRegistry
  };
}
